public class Score {

    public static void display(double wpm, double accuracy, double time) {
        System.out.println("\n===== RESULT =====");
        System.out.println("Time Taken: " + time + " sec");
        System.out.println("Speed: " + (int) wpm + " WPM");
        System.out.println("Accuracy: " + (int) accuracy + "%");

        if (wpm > 60) {
            System.out.println("Excellent Typing Speed!");
        } else if (wpm > 30) {
            System.out.println("Good Job! Keep Practicing.");
        } else {
            System.out.println("You need more practice.");
        }
    }
}