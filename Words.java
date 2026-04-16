import java.util.*;

public class Words {

    static String[] samples = {
            "Java is a powerful programming language",
            "Practice typing daily to improve speed",
            "Consistency is the key to success",
            "Artificial intelligence is the future",
            "Never give up on your goals"
    };

    public static String getRandomText() {
        Random rand = new Random();
        return samples[rand.nextInt(samples.length)];
    }
}
