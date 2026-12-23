package org.yrc.reddrop.web;

import jakarta.validation.constraints.*;
import org.yrc.reddrop.model.*;
import org.yrc.reddrop.util.BloodGroups;
import java.time.LocalDate;
import java.util.Map;

/** Request/response shapes. DonorPublic is the ONLY donor view ever sent to the public. */
public final class Dtos {
    private Dtos() {}

    public record DonorPublic(String code, String bloodGroup, String location, String status,
                              LocalDate lastDonated, LocalDate restingUntil) {
        public static DonorPublic from(Donor d) {
            return new DonorPublic(d.getCode(), d.getBloodGroup(), d.getLocation(), d.status(),
                    d.getLastDonated(), d.restingUntil());
        }
    }

    public record RegisterRequest(@NotBlank @Size(max = 60) String fullName,
                                  @NotBlank @Size(max = 80) String contact,
                                  @Pattern(regexp = BloodGroups.REGEX) String bloodGroup,
                                  @NotBlank @Size(max = 120) String location,
                                  Boolean available,
                                  @PastOrPresent LocalDate lastDonated) {}

    public record RegisterResponse(DonorPublic donor, String manageToken) {}

    public record UpdateRequest(Boolean available, @PastOrPresent LocalDate lastDonated,
                                @Size(max = 120) String location) {}

    public record AskIn(@NotBlank @Size(max = 60) String requesterName,
                        @NotBlank @Size(max = 80) String requesterContact,
                        @Size(max = 140) String message) {}

    /** Returned to the requester so they can follow the request on the Track page. */
    public record AskCreated(String trackingCode) {}

    /** The donor's view. Requester contact stays null until the donor accepts. */
    public record AskOut(Long id, String requesterName, String message, String status, String requesterContact) {
        public static AskOut from(ContactAsk a) {
            return new AskOut(a.getId(), a.getRequesterName(), a.getMessage(), a.getStatus(),
                    "ACCEPTED".equals(a.getStatus()) ? a.getRequesterContact() : null);
        }
    }

    /** The requester's view. Donor contact appears only after the donor accepts. */
    public record TrackOut(String trackingCode, String donorCode, String bloodGroup, String location,
                           String status, String donorContact, String message) {}

    public record BloodRequestIn(@Pattern(regexp = BloodGroups.REGEX) String bloodGroup,
                                 @Min(1) @Max(10) int units,
                                 @NotBlank @Size(max = 200) String location,
                                 @NotBlank @Size(max = 30) String urgency,
                                 @Size(max = 100) String note) {}

    public record BloodRequestOut(Long id, String bloodGroup, int units, String location, String urgency,
                                  String note, int alerted, int offers, boolean fulfilled) {
        public static BloodRequestOut from(BloodRequest r) {
            return new BloodRequestOut(r.getId(), r.getBloodGroup(), r.getUnits(), r.getLocation(),
                    r.getUrgency(), r.getNote(), r.getAlerted(), r.getOffers(), r.isFulfilled());
        }
    }

    public record CampIn(@NotBlank @Size(max = 100) String title,
                         @NotBlank @Size(max = 200) String location,
                         @NotNull @FutureOrPresent LocalDate campDate,
                         @NotBlank @Size(max = 40) String timeRange) {}

    public record Stats(long donors, long available, long resting, long paused, Map<String, Long> donorsByGroup,
                        long requests, long openRequests, long fulfilledRequests, long donorsAlerted, long offers,
                        long asks, long pendingAsks, long acceptedAsks, long declinedAsks,
                        long upcomingCamps, long totalCamps) {}
}
