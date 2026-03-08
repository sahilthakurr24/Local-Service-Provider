import { eq } from "drizzle-orm";
import { db } from "../src/db/index.js";
import { and } from "drizzle-orm";
import { serviceRequests } from "../src/db/schema/servicesReq.js";
import { bookings as bookingsTable } from "../src/db/schema/booking.js";

export async function availableServices(req, res) {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const provider = await db.query.providers.findFirst({
      where: (p, { eq }) => eq(p.id, user.id),
    });
    console.log(provider);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found",
      });
    }

    const availableRequests = await db.query.serviceRequests.findMany({
      where: (req, { eq, and, inArray }) =>
        and(
          eq(req.status, "OPEN"),
          eq(req.city, provider.city),
          eq(req.area, provider.area),
          inArray(req.skill, provider.skills),
        ),
    });

    console.log(availableRequests);
    if (!availableRequests)
      return res
        .status(404)
        .json({ success: false, messsage: "No services near by" });
    return res.status(200).json({
      success: true,
      message: "Available requests fetched successfully",
      data: availableRequests,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function acceptService(req, res) {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const serviceRequestId = req.params.id;

    if (!serviceRequestId) {
      return res.status(400).json({
        success: false,
        message: "Service request id required",
      });
    }

    const result = await db.transaction(async (tx) => {
      // Atomic update → prevents race condition
      const updated = await tx
        .update(serviceRequests)
        .set({ status: "ACCEPTED" })
        .where(
          and(
            eq(serviceRequests.id, serviceRequestId),
            eq(serviceRequests.status, "OPEN"),
          ),
        )
        .returning();

      if (updated.length === 0) {
        throw new Error("Service already accepted");
      }

      const acceptedServiceReq = updated[0];
      // Create booking
      const booking = await tx
        .insert(bookingsTable)
        .values({
          customerId: acceptedServiceReq.customerId,
          providerId: user.id,
          serviceId: acceptedServiceReq.id,
          address: acceptedServiceReq.address,
        })
        .returning()
        .catch((err) => {
          console.log(err);
        });

      console.log("bookings", booking);
      return booking[0];
    });

    console.log("result", result);

    return res.status(200).json({
      success: true,
      message: "Service accepted successfully",
      data: result,
    });
  } catch (error) {
    if (error.message === "Service already accepted") {
      return res.status(409).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function ProviderBookings(req, res) {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const providerBookings = await db
      .select()
      .from(bookingsTable)
      .where(eq(bookingsTable.providerId, user.id));

    return res.status(200).json({
      success: true,
      message: "Bookings fetched successfully",
      data: providerBookings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function userBookings(req, res) {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const userBookings = await db
      .select()
      .from(bookingsTable)
      .where(eq(bookingsTable.customerId, user.id));

    return res.status(200).json({
      success: true,
      message: "Bookings fetched successfully",
      data: userBookings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
