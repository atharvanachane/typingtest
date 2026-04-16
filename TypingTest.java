import java.util.*;

public class TypingTest {

    private Scanner sc = new Scanner(System.in);

    public void start() {
        System.out.println("===== JAVA TYPING TEST =====");
        System.out.println("Press ENTER to start...");
        sc.nextLine();

        String text = Words.getRandomText();
        System.out.println("\nType the following:\n");
        System.out.println(text);

        long startTime = System.currentTimeMillis();

        String userInput = sc.nextLine();

        long endTime = System.currentTimeMillis();

        double timeTaken = (endTime - startTime) / 1000.0;

        int wordCount = Utils.countWords(userInput);
        int correctChars = Utils.countCorrectChars(text, userInput);
        int totalChars = text.length();

        double accuracy = ((double) correctChars / totalChars) * 100;
        double wpm = (wordCount / timeTaken) * 60;

        Score.display(wpm, accuracy, timeTaken);
    }
}
