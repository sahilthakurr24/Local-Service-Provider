import { eq } from "drizzle-orm";
import { serviceRequestValidation } from "../schemaValidation/serviceRequest.schema.validation.js";
import { db } from "../src/db/index.js";
import { serviceRequests } from "../src/db/schema/servicesReq.js";
import { bookings } from "../src/db/schema/booking.js";
export async function createServiceReq(req, res) {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const result = serviceRequestValidation.safeParse(req.body);

    if (!result.success) {
      const issues = result.error.issues ?? [];

      return res.status(400).json({
        success: false,
        message: "Validation errors",
        errors: issues.map((err) => ({
          field: err.path?.[0] ?? "unknown",
          message: err.message,
        })),
      });
    }

    const { skill, description, city, address, preferredDate, area } =
      result.data;

    const insertedData = await db
      .insert(serviceRequests)
      .values({
        customerId: user.id,
        skill,
        description,
        city,
        address,
        area,
        preferredDate: new Date(preferredDate),
      })
      .returning();

    //adding to booking table

    await db.insert(bookings).values({
      customerId: user.id,
      providerId: null,
      serviceId: insertedData[0].id,
      address,
    });

    return res.status(200).json({
      success: true,
      message: "Service created successfully",
      data: insertedData[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function getMyServices(req, res) {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const services = await db
      .select({
        id: serviceRequests.id,
        skill: serviceRequests.skill,
        description: serviceRequests.description,
        city: serviceRequests.city,
        area: serviceRequests.area,
        address: serviceRequests.address,
        preferredDate: serviceRequests.preferredDate,
        createdAt: serviceRequests.createdAt,
        status: serviceRequests.status,
      })
      .from(serviceRequests)
      .leftJoin(bookings, eq(bookings.serviceId, serviceRequests.id))
      .where(eq(serviceRequests.customerId, user.id));

    const formatted = services.map((s) => ({
      id: s.id,
      skill: s.skill,
      description: s.description,
      city: s.city,
      area: s.area,
      address: s.address,
      preferredDate: s.preferredDate,
      createdAt: s.createdAt,
      status: s.status ?? "pending",

      provider: s.providerName
        ? {
            name: s.providerName,
            phone: s.providerPhone,
            rating: s.providerRating,
          }
        : null,
    }));

    return res.status(200).json({
      success: true,
      message: "Services fetched successfully",
      data: formatted,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function getServiceById(req, res) {
  try {
    const { id } = req.params;

    const service = await db
      .select()
      .from(serviceRequests)
      .where(eq(serviceRequests.id, id));

    if (!service.length) {
      return res.status(404).json({
        success: false,
        message: "Service request not found",
      });
    }

    if (req.user.role === "CUSTOMER" && service[0].customerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    return res.json({
      success: true,
      data: service,
    });
  } catch (error) {
    console.error("Get Service Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

export async function cancelService(req, res) {
  try {
    const user = req.user;
    const serviceId = req.params.id;

    if (!user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const service = await db
      .select()
      .from(serviceRequests)
      .where(eq(serviceRequests.id, serviceId));

    if (!service.length) {
      return res
        .status(404)
        .json({ success: false, message: "Service request not found" });
    }

    const existing = service[0];

    if (existing.customerId !== user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    if (existing.status !== "PENDING") {
      return res.status(400).json({
        success: false,
        message: "Only OPEN requests can be cancelled",
      });
    }

    await db
      .update(serviceRequests)
      .set({ status: "CANCELLED" })
      .where(eq(serviceRequests.id, serviceId));

    return res.json({
      success: true,
      message: "Service request cancelled",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
