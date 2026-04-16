public class Utils {

    public static int countWords(String input) {
        if (input.trim().isEmpty())
            return 0;
        return input.trim().split("\\s+").length;
    }

    public static int countCorrectChars(String original, String typed) {
        int correct = 0;
        int minLength = Math.min(original.length(), typed.length());

        for (int i = 0; i < minLength; i++) {
            if (original.charAt(i) == typed.charAt(i)) {
                correct++;
            }
        }
        return correct;
    }
}
