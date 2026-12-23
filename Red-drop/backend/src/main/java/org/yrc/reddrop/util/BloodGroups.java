package org.yrc.reddrop.util;

import java.util.*;

/** Red-cell compatibility: which groups a donor of each group can give to. */
public final class BloodGroups {
    public static final String REGEX = "^(A|B|AB|O)[+-]$";
    public static final List<String> ALL = List.of("O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+");
    private static final Map<String, List<String>> CAN_GIVE = new LinkedHashMap<>();

    static {
        CAN_GIVE.put("O-", List.of("O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"));
        CAN_GIVE.put("O+", List.of("O+", "A+", "B+", "AB+"));
        CAN_GIVE.put("A-", List.of("A-", "A+", "AB-", "AB+"));
        CAN_GIVE.put("A+", List.of("A+", "AB+"));
        CAN_GIVE.put("B-", List.of("B-", "B+", "AB-", "AB+"));
        CAN_GIVE.put("B+", List.of("B+", "AB+"));
        CAN_GIVE.put("AB-", List.of("AB-", "AB+"));
        CAN_GIVE.put("AB+", List.of("AB+"));
    }

    private BloodGroups() {}

    /** All donor groups that can give to the given recipient group. */
    public static List<String> donorsFor(String recipient) {
        return CAN_GIVE.entrySet().stream()
                .filter(e -> e.getValue().contains(recipient))
                .map(Map.Entry::getKey).toList();
    }
}
