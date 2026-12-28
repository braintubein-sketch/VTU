---
code: BIS402
subject: Advanced Java
scheme: VTU 2022 Scheme
module: 3
title: Introducing and Exploring Swing
syllabus: Introducing Swing: The Origin of Swing, Swing Is Built on AWT, Two Key Swing Features, The MVC Connection, Components and Containers, The Swing Packages, A Simple Swing Application, Event Handling, Painting in Swing. Exploring Swing: JLabel and ImageIcon, JTextField, The Swing Buttons - JButton, JToggleButton, Check Boxes, Radio Buttons. (Text Book 1: Ch. 31, 32)
---

# 3.1 The Origin of Swing

**Swing** is a set of classes for making **graphical user interfaces (GUIs)**: windows with buttons, text fields, lists, tables and more.

The first version of Java had only the **AWT (Abstract Window Toolkit)**. The AWT offers a basic set of controls, windows and dialogs. It uses the controls of the operating system: for each AWT component there is a matching control of the platform, called its **peer**. Because AWT components use the resources of the platform, they are called **heavyweight**.

**Problems of the AWT:**

1. The operating systems are different, so the same component could **look or behave differently** on different platforms. This was against the idea "write once, run anywhere".
2. The look of each component was fixed by the platform and could **not easily be changed**.
3. Heavyweight components had restrictions; for example, they were always rectangular and opaque.

The solution was **Swing**. It was introduced in **1997** as part of the **Java Foundation Classes (JFC)**. At first it was a separate library for Java 1.1; since **Java 1.2** it is a fixed part of Java.

:::fig A button of the AWT and a button of Swing
type: draw
size: 460 139
text 115 124.4 "AWT: heavyweight" center bold size=7.4
text 345 124.4 "Swing: lightweight" center bold size=7.4
line 230 7 230 133 thin
poly 50 96 180 96 180 114 50 114 thin fill=blue
text 115 102.6 "AWT button in the program" center size=6.8
arrow 115 96 115 80 navy
poly 50 61 180 61 180 79 50 79 thin fill=pink
text 115 67.6 "peer (platform button)" center bold size=6.8
arrow 115 61 115 45 navy
poly 40 22 190 22 190 44 40 44 thin fill=grey
text 115 30.6 "operating system draws it" center size=6.8
poly 280 96 410 96 410 114 280 114 thin fill=blue
text 345 102.6 "JButton in the program" center size=6.8
arrow 345 96 345 80 navy
poly 280 61 410 61 410 79 280 79 thin fill=green
text 345 67.6 "Java code draws it" center bold size=6.8
arrow 345 61 345 45 navy
poly 270 22 420 22 420 44 270 44 thin fill=grey
text 345 30.7 "operating system gives only the window" center size=6.4
text 115 8.4 "look depends on the platform" center italic size=6.6
text 345 8.4 "same look on all platforms" center italic size=6.6
:::

# 3.2 Swing Is Built on the AWT

Swing removes many limits of the AWT, but it does **not replace** it. Swing is built on the foundation of the AWT:

- the top-level windows of Swing are AWT windows;
- Swing uses the **same event handling** as the AWT;
- layout managers, colours, fonts and the class Graphics come from the AWT.

So a Swing programmer also needs a basic knowledge of the AWT and of event handling.

| Point | AWT | Swing |
|---|---|---|
| Package | java.awt | javax.swing |
| Components | Heavyweight (peers) | Lightweight (written in Java) |
| Look | That of the platform | The same everywhere, and can be changed |
| Set of components | Basic | Rich: tables, trees, tabbed panes, ... |
| Class names | Button, Label, Frame | Begin with J: JButton, JLabel, JFrame |
| Architecture | Not MVC | Model-delegate (from MVC) |
| Icons on buttons, tool tips | No | Yes |

# 3.3 Two Key Swing Features

## 3.3.1 Swing components are lightweight

With very few exceptions, Swing components are written **entirely in Java** and are not mapped to controls of the platform. They are more **efficient and flexible**. Their look is determined by Swing and not by the operating system, so they work in a **consistent way on all platforms**.

## 3.3.2 Swing supports a pluggable look and feel

Each Swing component is drawn by Java code, so its look can be separated from its logic. The look of a component can therefore be changed **without any other change in the program**. A complete set of such designs is called a **look and feel**; it can be "plugged in", even at run time.

**Advantages:** a program can look the same on all platforms, it can look like the programs of one platform, or it can have its own design.

The look and feel **Metal** is the default and is available everywhere, as is **Nimbus**. On Windows there is also the Windows look and feel.

```
UIManager.setLookAndFeel("javax.swing.plaf.nimbus.NimbusLookAndFeel");
```

# 3.4 The MVC Connection

Every visual component has three aspects:

1. how it **looks** on the screen;
2. how it **reacts** to the user;
3. the **state information** that belongs to it.

The architecture **Model-View-Controller (MVC)** has one part for each of them:

| Part | Task | Example: check box |
|---|---|---|
| **Model** | Stores the state | Is it checked or not? |
| **View** | Displays the component, depending on the model | The box, with or without a tick |
| **Controller** | Reacts to the user and changes the model | A click changes the state; then the view is updated |

If the parts are separate, each of them can be changed without affecting the other two.

:::fig Model, view and controller
type: draw
size: 460 133
text 110 118.4 "(a) MVC" center bold size=7.4
text 345 118.4 "(b) Swing: model-delegate" center bold size=7.4
line 228 7 228 127 thin
poly 75 85 145 85 145 105 75 105 thin fill=cream
text 110 92.3 "Model" center bold size=7.4
poly 21 29 91 29 91 49 21 49 thin fill=blue
text 56 36.3 "View" center bold size=7.4
poly 126 29 202 29 202 49 126 49 thin fill=green
text 164 36.3 "Controller" center bold size=7.4
arrow 92 85 66 49 navy
text 58 66.4 "shows state" center size=6.4
arrow 154 49 128 85 navy
text 168 66.4 "changes state" center size=6.4
arrow 91 39 126 39 navy
text 110 14.4 "user action goes to the controller" center italic size=6.4
poly 252 48 328 48 328 82 252 82 thin fill=cream
text 290 66.8 "Model" center bold size=7
text 290 58.2 "ButtonModel" center bold size=7
poly 348 29 440 29 440 101 348 101 thin fill=grey
text 394 88.4 "UI delegate (ButtonUI)" center bold size=6.2
poly 359 66 429 66 429 82 359 82 thin fill=blue
text 394 71.5 "View" center bold size=7
poly 359 41 429 41 429 57 359 57 thin fill=green
text 394 46.5 "Controller" center bold size=7
arrow 328 71 348 71 navy
arrow 348 57 328 57 navy
text 345 14.4 "view and controller in one part" center italic size=6.4
:::

**Swing uses a modified version:** the view and the controller are joined into one part, the **UI delegate**. This is called the **model-delegate architecture** (or separable model architecture).

- **Model:** most components have a model, described by an interface. The state of a button, for example, is described by the interface **ButtonModel**.
- **UI delegate:** classes that inherit **ComponentUI**; for a button it is **ButtonUI**.

Because the view (look) and the controller (feel) are separate from the component, the look and feel can be changed without affecting how the component is used.

# 3.5 Components and Containers

A Swing GUI consists of two kinds of items:

- A **component** is an independent visual control, such as a button or a text field.
- A **container** holds a group of components. It is a special type of component.

A component must be held in a container to be displayed. So every Swing GUI has **at least one container**. Containers can hold other containers; this gives a **containment hierarchy** with a **top-level container** at the top.

## 3.5.1 Components

Swing components are derived from the class **JComponent** (except the top-level containers). JComponent gives the functions that all components have in common, such as the pluggable look and feel. It inherits the AWT classes **Container** and **Component**.

:::fig Classes of the Swing components (JDialog extends the AWT class Dialog)
type: draw
size: 460 173.6
poly 194 151.6 266 151.6 266 167.6 194 167.6 thin fill=grey
text 230 157.2 "Component" center bold size=6.6
line 230 151.6 230 146.6 thin
line 230 146.6 230 141.6 thin
poly 194 125.6 266 125.6 266 141.6 194 141.6 thin fill=grey
text 230 131.2 "Container" center bold size=6.6
line 230 125.6 230 119.6 thin
line 90 119.6 300 119.6 thin
line 90 119.6 90 113.6 thin
line 300 119.6 300 113.6 thin
poly 54 97.6 126 97.6 126 113.6 54 113.6 thin fill=grey
text 90 103.2 "Window" center bold size=6.6
poly 264 97.6 336 97.6 336 113.6 264 113.6 thin fill=blue
text 300 103.2 "JComponent" center bold size=6.6
line 90 97.6 90 91.6 thin
line 46 91.6 134 91.6 thin
line 46 91.6 46 85.6 thin
line 134 91.6 134 85.6 thin
poly 10 69.6 82 69.6 82 85.6 10 85.6 thin fill=grey
text 46 75.2 "Frame" center bold size=6.6
poly 98 69.6 170 69.6 170 85.6 98 85.6 thin fill=pink
text 134 75.2 "JWindow" center bold size=6.6
line 46 69.6 46 63.6 thin
line 46 63.6 46 57.6 thin
poly 10 41.6 82 41.6 82 57.6 10 57.6 thin fill=pink
text 46 47.2 "JFrame" center bold size=6.6
line 300 97.6 300 91.6 thin
line 216 91.6 364 91.6 thin
line 216 91.6 216 85.6 thin
line 290 91.6 290 85.6 thin
line 364 91.6 364 85.6 thin
poly 179 69.6 253 69.6 253 85.6 179 85.6 thin fill=cream
text 216 75.2 "JLabel, JPanel, ..." center bold size=6.6
poly 256 69.6 324 69.6 324 85.6 256 85.6 thin fill=cream
text 290 75.2 "JTextComponent" center bold size=6.6
poly 330 69.6 398 69.6 398 85.6 330 85.6 thin fill=cream
text 364 75.2 "AbstractButton" center bold size=6.6
line 290 69.6 290 63.6 thin
line 290 63.6 290 57.6 thin
poly 254 41.6 326 41.6 326 57.6 254 57.6 thin fill=cream
text 290 47.2 "JTextField" center bold size=6.6
line 364 69.6 364 63.6 thin
line 364 63.6 364 57.6 thin
poly 330 41.6 398 41.6 398 57.6 330 57.6 thin fill=cream
text 364 47.2 "JButton, ..." center bold size=6.6
poly 17 7.1 31 7.1 31 16.1 17 16.1 thin fill=grey
text 35 7 "AWT class" left size=6.4
poly 103 7.1 117 7.1 117 16.1 103 16.1 thin fill=pink
text 121 7 "top-level container (heavyweight)" left size=6.4
poly 277 7.1 291 7.1 291 16.1 277 16.1 thin fill=cream
text 295 7 "lightweight component" left size=6.4
:::

All component classes are in the package **javax.swing** and begin with **J**. Important ones are:

| Group | Classes |
|---|---|
| Text | JLabel, JTextField, JPasswordField, JTextArea, JEditorPane |
| Buttons | JButton, JToggleButton, JCheckBox, JRadioButton |
| Choice | JList, JComboBox, JSpinner, JSlider |
| Data | JTable, JTree, JProgressBar |
| Menus | JMenuBar, JMenu, JMenuItem, JPopupMenu, JToolBar |
| Containers | JPanel, JScrollPane, JTabbedPane, JSplitPane |
| Windows | JFrame, JDialog, JWindow, JOptionPane, JFileChooser |

## 3.5.2 Containers

| Top-level containers | Lightweight containers |
|---|---|
| **JFrame, JDialog, JWindow, JApplet** | **JPanel, JScrollPane, JRootPane**, ... |
| Do **not** inherit JComponent; they inherit AWT classes | Inherit JComponent |
| **Heavyweight** | Lightweight |
| At the top of the hierarchy, not inside another container | Used to group components inside another container |

JFrame is the usual one for applications. JApplet was for applets in web pages and is out of date.

## 3.5.3 The top-level container panes

Each top-level container has a set of **panes**. At the top is an object of the class **JRootPane**, a lightweight container that manages the other panes and the optional menu bar:

:::fig The panes of a top-level container, from bottom to top
type: draw
size: 460 142.4
poly 60 7 210 7 254 31 104 31 thin fill=grey
text 157 13.4 "JRootPane" center bold size=7.4
text 290 13.4 "manages all panes" left size=6.8
line 250 19 284 19 dash
poly 60 39 210 39 254 63 104 63 thin fill=cream
text 157 45.4 "Layered pane" center bold size=7.4
text 290 45.4 "depth: holds menu bar and content pane" left size=6.8
line 250 51 284 51 dash
poly 60 71 210 71 254 95 104 95 thin fill=blue
text 157 77.4 "Content pane" center bold size=7.4
text 290 77.4 "your components" left size=6.8
line 250 83 284 83 dash
poly 60 103 210 103 254 127 104 127 thin fill=white
text 157 109.4 "Glass pane" center bold size=7.4
text 290 109.4 "transparent, on top of all" left size=6.8
line 250 115 284 115 dash
arrow 30 9 30 127 navy
text 30 130.4 "above" center size=6.4
:::

| Pane | Description |
|---|---|
| **Glass pane** | Lies **above** all others and covers them completely. It is transparent. It is used to catch the mouse events of the whole window, or to paint over other components |
| **Layered pane** | An object of **JLayeredPane**. It gives the components a **depth** (which one overlaps the other). It holds the content pane and the menu bar |
| **Content pane** | The pane to which **your components are added**. It is an opaque JPanel with a BorderLayout |

# 3.6 The Swing Packages

Swing is large and uses many packages:

| Package | Contents |
|---|---|
| **javax.swing** | The main package: components such as JButton and JLabel; every Swing program must import it |
| javax.swing.border | Borders |
| **javax.swing.event** | Events and listeners of Swing |
| javax.swing.colorchooser, javax.swing.filechooser | Support for JColorChooser and JFileChooser |
| javax.swing.plaf, plaf.basic, plaf.metal, plaf.multi, plaf.nimbus, plaf.synth | Pluggable look and feel |
| javax.swing.table, javax.swing.tree | Support for JTable and JTree |
| javax.swing.text, text.html, text.html.parser, text.rtf | Text components, HTML and RTF |
| javax.swing.undo | Undo and redo |

# 3.7 A Simple Swing Application

There are two kinds of Swing programs: **desktop applications** and the old applets. The following application has one window with one label.

```
import javax.swing.*;

public class SwingDemo {
    SwingDemo() {
        JFrame f = new JFrame("My First Swing Program");    // top-level container
        f.setSize(320, 110);                                // size in pixels
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);   // close = end the program
        JLabel l = new JLabel("  Welcome to Advanced Java");  // a component
        f.add(l);                                           // into the content pane
        f.setVisible(true);                                 // show the window
    }
    public static void main(String[] args) {
        // create the window on the event dispatching thread
        SwingUtilities.invokeLater(() -> new SwingDemo());
    }
}
```

:::fig The window of the first program
type: draw
size: 460 69
poly 130 7 330 7 330 63 130 63 thin fill=white
poly 130 50 330 50 330 63 130 63 thin fill=grey
text 135 51.8 "My First Swing Program" left bold size=6.6
text 299 51.8 "–" center size=7
poly 308.8 54.5 313.2 54.5 313.2 58.9 308.8 58.9 thin fill=white
text 323 51.8 "×" center size=7
text 140 22 "Welcome to Advanced Java" left bold size=6.8
:::

**Explanation:**

1. **`import javax.swing.*;`** makes the Swing classes available.
2. **`new JFrame("My First Swing Program")`** makes a top-level window with a title bar and the buttons for closing, minimizing and maximizing.
3. **`setSize(int width, int height)`** sets the size in pixels.
4. **`setDefaultCloseOperation(...)`** says what happens when the user closes the window. Without this line the window only disappears, and the program goes on running.
5. **`new JLabel(...)`** makes a component that shows text.
6. **`f.add(l)`** puts the label into the **content pane** of the frame. (Before JDK 5 one had to write `f.getContentPane().add(l)`.)
7. **`setVisible(true)`** displays the window. A new JFrame is invisible.
8. **`SwingUtilities.invokeLater(...)`** creates the window on the event dispatching thread.

| Constant for closing | Effect |
|---|---|
| `JFrame.EXIT_ON_CLOSE` | The program ends |
| `JFrame.DISPOSE_ON_CLOSE` | The window is removed and its memory is freed |
| `JFrame.HIDE_ON_CLOSE` | The window becomes invisible (default) |
| `JFrame.DO_NOTHING_ON_CLOSE` | Nothing happens |

## 3.7.1 The event dispatching thread

Swing programs are **event-driven**. Swing calls the event handlers on its own thread, the **event dispatching thread (EDT)**, and not on the main thread. To avoid problems (two threads changing the same component), **all GUI components must be created and changed on the EDT**.

| `invokeLater(Runnable obj)` | `invokeAndWait(Runnable obj)` |
|---|---|
| Returns **immediately**; obj runs later on the EDT | **Waits** until obj has finished |
| The usual way to start a GUI | Used when the result is needed at once |
| Throws no checked exception | InterruptedException, InvocationTargetException |

An event handler should finish quickly. A long task belongs in another thread (for example a **SwingWorker**), because the window does not react while the handler is running.

## 3.7.2 Layout managers

The **layout manager** of a container decides the position and size of the components.

:::fig Three layout managers
type: draw
size: 460 111.6
text 80 99.6 "BorderLayout" center bold size=7.2
poly 15 81.2 145 81.2 145 95.2 15 95.2 thin fill=blue
text 80 85.9 "NORTH" center size=6.4
poly 15 7.2 145 7.2 145 21.2 15 21.2 thin fill=blue
text 80 11.9 "SOUTH" center size=6.4
poly 15 21.2 47 21.2 47 81.2 15 81.2 thin fill=green
text 31 49 "WEST" center size=6
poly 113 21.2 145 21.2 145 81.2 113 81.2 thin fill=green
text 129 49 "EAST" center size=6
poly 47 21.2 113 21.2 113 81.2 47 81.2 thin fill=cream
text 80 48.8 "CENTER" center bold size=6.8
text 232 99.6 "FlowLayout" center bold size=7.2
poly 167 7.2 297 7.2 297 95.2 167 95.2 thin fill=white
poly 178 74.7 218 74.7 218 89.7 178 89.7 thin fill=blue
text 198 79.8 "1" center size=6.8
poly 222 74.7 258 74.7 258 89.7 222 89.7 thin fill=blue
text 240 79.8 "2" center size=6.8
poly 263 74.7 293 74.7 293 89.7 263 89.7 thin fill=blue
text 278 79.8 "3" center size=6.8
poly 185 52.7 235 52.7 235 67.7 185 67.7 thin fill=blue
text 210 57.8 "4" center size=6.8
poly 239 52.7 285 52.7 285 67.7 239 67.7 thin fill=blue
text 262 57.8 "5" center size=6.8
text 384 99.6 "GridLayout(3, 2)" center bold size=7.2
poly 320 65.5 384 65.5 384 94.9 320 94.9 thin fill=cream
text 352 77.8 "1" center size=6.8
poly 384 65.5 448 65.5 448 94.9 384 94.9 thin fill=cream
text 416 77.8 "2" center size=6.8
poly 320 36.3 384 36.3 384 65.6 320 65.6 thin fill=cream
text 352 48.5 "3" center size=6.8
poly 384 36.3 448 36.3 448 65.6 384 65.6 thin fill=cream
text 416 48.5 "4" center size=6.8
poly 320 7 384 7 384 36.2 320 36.2 thin fill=cream
text 352 19.2 "5" center size=6.8
poly 384 7 448 7 448 36.2 384 36.2 thin fill=cream
text 416 19.2 "6" center size=6.8
:::

| Layout | Arrangement |
|---|---|
| **BorderLayout** | NORTH, SOUTH, EAST, WEST and CENTER (default of the content pane). A component without a region goes to CENTER; a second one there **replaces** the first |
| **FlowLayout** | One after the other, a new line when the line is full (default of JPanel) |
| **GridLayout** | Rows and columns with cells of the same size |

# 3.8 Event Handling

Swing uses the **delegation event model** of the AWT. A **source** generates an **event** and sends it to one or more **listeners**. The listener waits until it receives an event, handles it and returns. The source thus **delegates** the handling of the event to the listener.

:::fig The delegation event model
type: draw
size: 460 112
poly 20 40.6 112 40.6 112 74.6 20 74.6 thin fill=blue
text 66 59.3 "Source" center bold size=7.2
text 66 50.7 "JButton" center bold size=7.2
poly 184 40.6 276 40.6 276 74.6 184 74.6 thin fill=cream
text 230 59.3 "Event object" center bold size=7.2
text 230 50.7 "ActionEvent" center bold size=7.2
poly 346 40.6 442 40.6 442 74.6 346 74.6 thin fill=green
text 394 59.4 "Listener" center bold size=7
text 394 50.8 "actionPerformed()" center bold size=7
arrow 112 57.6 184 57.6 navy
text 148 61 "2. creates" center size=6.4
arrow 276 57.6 346 57.6 navy
text 311 61 "3. is sent to" center size=6.4
pline 394.0 74.6 394.0 97.6 66.0 97.6 dash
arrow 66 97.6 66 75.6 navy
text 230 100 "1. the listener is registered: addActionListener(...)" center size=6.6
pline 394.0 40.6 394.0 19.6 66.0 19.6 dash
arrow 66 19.6 66 39.6 navy
text 230 7 "4. returns after handling the event" center size=6.6
:::

**Steps for handling an event:**

1. Import `java.awt.event.*` (and for some events `javax.swing.event.*`).
2. Write a listener: a class (or lambda expression) that implements the listener interface.
3. Register it with the source: `button.addActionListener(listener);`
4. Write the reaction in the method of the interface.

| Event | Generated by | Listener and method |
|---|---|---|
| **ActionEvent** | Button pressed, Enter in a text field, menu item | ActionListener: `actionPerformed(ActionEvent ae)` |
| **ItemEvent** | Check box, radio button, toggle button, combo box | ItemListener: `itemStateChanged(ItemEvent ie)` |
| **ChangeEvent** | Slider, spinner, tabbed pane | ChangeListener: `stateChanged(ChangeEvent ce)` |
| **CaretEvent** | The cursor of a text component moves | CaretListener: `caretUpdate(CaretEvent ce)` |
| **ListSelectionEvent** | Selection in a list or table | ListSelectionListener: `valueChanged(...)` |
| **MouseEvent, KeyEvent** | Mouse, keyboard | MouseListener, KeyListener |
| **WindowEvent** | Window opened, closed | WindowListener |

**Java program: two buttons, Alpha and Beta (laboratory program)**

```
import java.awt.FlowLayout;
import javax.swing.*;

public class EventDemo {
    private final JLabel lab = new JLabel("Press a button.");

    EventDemo() {
        JFrame f = new JFrame("An Event Example");
        f.setLayout(new FlowLayout());               // components side by side
        f.setSize(280, 110);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        JButton alpha = new JButton("Alpha");
        JButton beta = new JButton("Beta");
        alpha.addActionListener(ae -> lab.setText("Alpha pressed"));
        beta.addActionListener(ae -> lab.setText("Beta pressed"));

        f.add(alpha); f.add(beta); f.add(lab);
        f.setVisible(true);
    }
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new EventDemo());
    }
}
```

:::fig The window of the event program
type: draw
size: 460 79.6
poly 8 17.6 144 17.6 144 73.6 8 73.6 thin fill=white
poly 8 60.6 144 60.6 144 73.6 8 73.6 thin fill=grey
text 13 62.4 "An Event Example" left bold size=6.6
text 113 62.4 "–" center size=7
poly 122.8 65.1 127.2 65.1 127.2 69.5 122.8 69.5 thin fill=white
text 137 62.4 "×" center size=7
poly 15 34.1 49 34.1 49 49.1 15 49.1 thin fill=blue
text 32 39.2 "Alpha" center bold size=6.8
poly 52 34.1 84 34.1 84 49.1 52 49.1 thin fill=blue
text 68 39.2 "Beta" center bold size=6.8
text 88 36.6 "Press a button." left bold size=6
poly 162 17.6 298 17.6 298 73.6 162 73.6 thin fill=white
poly 162 60.6 298 60.6 298 73.6 162 73.6 thin fill=grey
text 167 62.4 "An Event Example" left bold size=6.6
text 267 62.4 "–" center size=7
poly 276.8 65.1 281.2 65.1 281.2 69.5 276.8 69.5 thin fill=white
text 291 62.4 "×" center size=7
poly 169 34.1 203 34.1 203 49.1 169 49.1 thin fill=blue
text 186 39.2 "Alpha" center bold size=6.8
poly 206 34.1 238 34.1 238 49.1 206 49.1 thin fill=blue
text 222 39.2 "Beta" center bold size=6.8
text 242 36.6 "Alpha pressed" left bold size=6
poly 316 17.6 452 17.6 452 73.6 316 73.6 thin fill=white
poly 316 60.6 452 60.6 452 73.6 316 73.6 thin fill=grey
text 321 62.4 "An Event Example" left bold size=6.6
text 421 62.4 "–" center size=7
poly 430.8 65.1 435.2 65.1 435.2 69.5 430.8 69.5 thin fill=white
text 445 62.4 "×" center size=7
poly 323 34.1 357 34.1 357 49.1 323 49.1 thin fill=blue
text 340 39.2 "Alpha" center bold size=6.8
poly 360 34.1 392 34.1 392 49.1 360 49.1 thin fill=blue
text 376 39.2 "Beta" center bold size=6.8
text 396 36.6 "Beta pressed" left bold size=6
text 230 7 "at the start, after a click on Alpha, after a click on Beta" center italic size=6.4
:::

**Three ways to write a listener:**

```
// 1. lambda expression (since JDK 8): shortest
alpha.addActionListener(ae -> lab.setText("Alpha pressed"));

// 2. anonymous inner class
alpha.addActionListener(new ActionListener() {
    public void actionPerformed(ActionEvent ae) { lab.setText("Alpha pressed"); }
});

// 3. the window class itself implements ActionListener
alpha.addActionListener(this);
```

A lambda is possible only for interfaces with **one** abstract method, such as ActionListener. For a MouseListener with five methods one can extend the class **MouseAdapter**.

# 3.9 Painting in Swing

A program can also draw directly into the area of a component, with lines, rectangles, ovals and text.

## 3.9.1 Painting fundamentals

- When a component must be drawn, Swing calls its method **`paint(Graphics g)`**. This happens when the window is shown, enlarged or uncovered.
- In Swing, paint() calls three methods in this order: **`paintComponent()`**, **`paintBorder()`**, **`paintChildren()`**.
- To draw, make a **subclass of JPanel** and override **`protected void paintComponent(Graphics g)`**.
- The first statement should be **`super.paintComponent(g);`**. It draws the background.
- The program never calls paintComponent() itself. It calls **`repaint()`**, and Swing paints as soon as possible.
- The class **Graphics** has the drawing methods: `drawLine`, `drawRect`, `fillRect`, `drawOval`, `fillOval`, `drawString`, `setColor`, `setFont`.

## 3.9.2 Computing the paintable area

The output is cut at the edge of the component. A component can also have a **border**, which must not be painted over. The method **`Insets getInsets()`** returns the width of the border on each side in the fields **top, bottom, left, right**. `getWidth()` and `getHeight()` give the size of the component.

:::fig Border and paintable area of a component
type: draw
size: 460 140
poly 120 30.6 340 30.6 340 126.6 120 126.6 thin fill=pink
poly 138 46.6 322 46.6 322 110.6 138 110.6 thin fill=white
text 230 75.9 "paintable area" center bold size=7.4
text 116 128 "(0, 0)" right size=6.8
text 230 113 "insets.top" center size=6.4
text 230 33 "insets.bottom" center size=6.4
arrow 60 78.6 128 78.6 navy
text 58 81 "insets.left" center size=6.4
arrow 400 78.6 332 78.6 navy
text 402 81 "insets.right" center size=6.4
pline 120.0 22.6 120.0 18.6 340.0 18.6 340.0 22.6 navy
text 230 7 "getWidth()" center bold size=6.8
:::

**Paintable width** = getWidth() - left - right; **paintable height** = getHeight() - top - bottom.

:::note Example 1 (paintable area)
A panel is 300 pixels wide and 200 pixels high and has a border of 5 pixels on all sides. Find the paintable area and the largest rectangle for fillRect().
Width 300 - 5 - 5 = **290**, height 200 - 5 - 5 = **190**. The call is **g.fillRect(5, 5, 290, 190)**: the first two values are left and top.
:::

**Java program: a bar chart with a new set of values for each click**

```
import java.awt.*;
import java.util.Random;
import javax.swing.*;

class BarPanel extends JPanel {
    private static final long serialVersionUID = 1L;
    private final Random r = new Random();
    private int[] value = {40, 75, 60, 90, 25};

    BarPanel() { setBorder(BorderFactory.createLineBorder(Color.RED, 4)); }

    void newValues() {
        value = r.ints(5, 10, 101).toArray();        // five numbers from 10 to 100
        repaint();                                   // ask Swing to paint again
    }
    @Override protected void paintComponent(Graphics g) {
        super.paintComponent(g);                     // always first: background
        Insets in = getInsets();                     // space used by the border
        int w = getWidth() - in.left - in.right;
        int h = getHeight() - in.top - in.bottom;
        int step = w / value.length;
        g.setColor(Color.BLUE);
        for (int i = 0; i < value.length; i++) {
            int bar = value[i] * h / 110;
            g.fillRect(in.left + i * step + 5, in.top + h - bar, step - 10, bar);
        }
    }
}

public class PaintDemo {
    PaintDemo() {
        JFrame f = new JFrame("Paint Demo");
        f.setSize(300, 220);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        BarPanel p = new BarPanel();
        JButton b = new JButton("New values");
        b.addActionListener(e -> p.newValues());
        f.add(p, BorderLayout.CENTER);
        f.add(b, BorderLayout.SOUTH);
        f.setVisible(true);
    }
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new PaintDemo());
    }
}
```

:::fig The first values of the bar chart
type: draw
size: 460 143
poly 150 7 310 7 310 137 150 137 thin fill=white
poly 150 124 310 124 310 137 150 137 thin fill=grey
text 155 125.8 "Paint Demo" left bold size=6.6
text 279 125.8 "–" center size=7
poly 288.8 128.5 293.2 128.5 293.2 132.9 288.8 132.9 thin fill=white
text 303 125.8 "×" center size=7
poly 152 24 308 24 308 122 152 122 thin fill=pink
poly 156 28 304 28 304 118 156 118 thin fill=white
poly 160.6 28 180.6 28 180.6 60.7 160.6 60.7 thin fill=blue
text 170.6 61.1 "40" center size=6
poly 190.2 28 210.2 28 210.2 89.4 190.2 89.4 thin fill=blue
text 200.2 89.8 "75" center size=6
poly 219.8 28 239.8 28 239.8 77.1 219.8 77.1 thin fill=blue
text 229.8 77.5 "60" center size=6
poly 249.4 28 269.4 28 269.4 101.6 249.4 101.6 thin fill=blue
text 259.4 102 "90" center size=6
poly 279 28 299 28 299 48.5 279 48.5 thin fill=blue
text 289 48.9 "25" center size=6
poly 152 8.5 308 8.5 308 22.5 152 22.5 thin fill=blue
text 230 13.1 "New values" center bold size=6.8
:::

In the panel the y values grow **downwards**. So a bar of height bar that stands on the bottom begins at y = top + h - bar.

:::note Example 2 (height of a bar)
The paintable height is 165 pixels, and 110 is the largest value of the scale. How high is the bar for the value 90, and at which y does it begin (border 4)?
bar = 90 × 165 / 110 = **135** pixels. y = 4 + 165 - 135 = **34**.
:::

# 3.10 JLabel and ImageIcon

**JLabel** is the simplest component. It shows **text, an icon, or both**. It is passive: it does not react to the user.

| Constructor or method | Use |
|---|---|
| `JLabel(String str)` | Label with a text |
| `JLabel(Icon icon)` | Label with an icon |
| `JLabel(String str, Icon icon, int align)` | Both; align is LEFT, RIGHT, CENTER, LEADING or TRAILING |
| `String getText()`, `void setText(String str)` | Reads or changes the text |
| `Icon getIcon()`, `void setIcon(Icon icon)` | Reads or changes the icon |

The constants for align come from the interface **SwingConstants**, which JLabel implements.

**ImageIcon** is the easiest way to get an icon. It implements the interface **Icon** and holds an image from a file (GIF, JPEG or PNG):

**`ImageIcon(String filename)`**

```
import javax.swing.*;

public class IconDemo {
    IconDemo() {
        JFrame f = new JFrame("JLabel and ImageIcon");
        f.setSize(320, 170);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        ImageIcon icon = new ImageIcon("logo.png");          // reads the image file
        JLabel l = new JLabel("Study Notes", icon, JLabel.CENTER);
        l.setToolTipText(icon.getIconWidth() + " x " + icon.getIconHeight() + " pixels");
        f.add(l);
        f.setVisible(true);
    }
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new IconDemo());
    }
}
```

:::fig A label with an icon and a text
type: draw
size: 460 87
poly 140 7 320 7 320 81 140 81 thin fill=white
poly 140 68 320 68 320 81 140 81 thin fill=grey
text 145 69.8 "JLabel and ImageIcon" left bold size=6.6
text 289 69.8 "–" center size=7
poly 298.8 72.5 303.2 72.5 303.2 76.9 298.8 76.9 thin fill=white
text 313 69.8 "×" center size=7
poly 170 33.5 210 33.5 210 42.5 170 42.5 thin fill=blue
poly 170 24.5 210 24.5 210 33.5 170 33.5 thin fill=cream
poly 170 15.5 210 15.5 210 24.5 170 24.5 thin fill=blue
text 218 24 "Study Notes" left bold size=6.8
:::

If the file is not found, there is **no exception**; the label simply appears without a picture.

# 3.11 JTextField

**JTextField** is the simplest text component. The user can edit **one line** of text. It is derived from **JTextComponent**, which gives the basic functions of all text components. Its model is the interface **Document**.

| Constructor | Meaning |
|---|---|
| `JTextField(int cols)` | Empty, cols columns wide |
| `JTextField(String str)` | Shows str; as wide as the text |
| `JTextField(String str, int cols)` | Shows str; cols columns wide |

- **Enter** generates an **ActionEvent**.
- Each movement of the cursor generates a **CaretEvent**.
- **`getText()`** returns the text, **`setText()`** changes it.
- `getSelectedText()` returns the marked part; `setEditable(false)` makes the field read-only.
- For passwords there is the subclass **JPasswordField**; its method `getPassword()` returns a char array.

**Java program: is the word a palindrome?**

```
import java.awt.FlowLayout;
import javax.swing.*;

public class TextDemo {
    TextDemo() {
        JFrame f = new JFrame("JTextField");
        f.setLayout(new FlowLayout());
        f.setSize(300, 120);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        JTextField tf = new JTextField(15);          // 15 columns wide
        JLabel out = new JLabel("Type a word and press Enter");
        tf.addActionListener(ae -> {                 // Enter key
            String s = tf.getText().trim();
            String r = new StringBuilder(s).reverse().toString();
            out.setText(r + (s.equalsIgnoreCase(r) ? " (palindrome)" : " (no palindrome)"));
        });
        f.add(tf); f.add(out);
        f.setVisible(true);
    }
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new TextDemo());
    }
}
```

:::fig Results for two words
type: draw
size: 460 69
poly 20 7 216 7 216 63 20 63 thin fill=white
poly 20 50 216 50 216 63 20 63 thin fill=grey
text 25 51.8 "JTextField" left bold size=6.6
text 185 51.8 "–" center size=7
poly 194.8 54.5 199.2 54.5 199.2 58.9 194.8 58.9 thin fill=white
text 209 51.8 "×" center size=7
poly 30 24 106 24 106 38 30 38 thin fill=white
text 34 26 "Malayalam" left bold size=6.8
text 112 26 "malayalaM (palindrome)" left bold size=6.8
poly 244 7 440 7 440 63 244 63 thin fill=white
poly 244 50 440 50 440 63 244 63 thin fill=grey
text 249 51.8 "JTextField" left bold size=6.6
text 409 51.8 "–" center size=7
poly 418.8 54.5 423.2 54.5 423.2 58.9 418.8 58.9 thin fill=white
text 433 51.8 "×" center size=7
poly 254 24 330 24 330 38 254 38 thin fill=white
text 258 26 "Java" left bold size=6.8
text 336 26 "avaJ (no palindrome)" left bold size=6.8
:::

# 3.12 The Swing Buttons

Swing has four kinds of buttons: **JButton, JToggleButton, JCheckBox and JRadioButton**. All of them are subclasses of **AbstractButton**, which extends JComponent.

:::fig Class hierarchy of the Swing buttons
type: draw
size: 460 111
poly 194 89 266 89 266 105 194 105 thin fill=grey
text 230 94.6 "JComponent" center bold size=6.6
line 230 89 230 84 thin
line 230 84 230 79 thin
poly 188 63 272 63 272 79 188 79 thin fill=blue
text 230 68.6 "AbstractButton" center bold size=6.6
line 230 63 230 57 thin
line 130 57 330 57 thin
line 130 57 130 51 thin
line 330 57 330 51 thin
poly 94 35 166 35 166 51 94 51 thin fill=cream
text 130 40.6 "JButton" center bold size=6.6
poly 288 35 372 35 372 51 288 51 thin fill=cream
text 330 40.6 "JToggleButton" center bold size=6.6
line 330 35 330 29 thin
line 270 29 390 29 thin
line 270 29 270 23 thin
line 390 29 390 23 thin
poly 234 7 306 7 306 23 234 23 thin fill=cream
text 270 12.6 "JCheckBox" center bold size=6.6
poly 354 7 426 7 426 23 354 23 thin fill=cream
text 390 12.6 "JRadioButton" center bold size=6.6
:::

**Methods of AbstractButton:**

| Method | Use |
|---|---|
| `getText()`, `setText(String str)` | The text of the button |
| `setIcon(Icon i)` | The normal icon |
| `setDisabledIcon`, `setPressedIcon`, `setSelectedIcon`, `setRolloverIcon` | Icons for the other states (rollover: the mouse is over the button) |
| `setActionCommand(String s)`, `getActionCommand()` | A name that is sent with the ActionEvent |
| `isSelected()`, `setSelected(boolean b)` | Is it switched on? |
| `setEnabled(boolean b)` | false: grey, does not react |
| `addActionListener`, `addItemListener`, `addChangeListener` | Register the listeners |

The model of all buttons is defined by the interface **ButtonModel**.

## 3.12.1 JButton

**JButton** is an ordinary push button. It can contain a text, an icon or both:

**`JButton(Icon icon)`**, **`JButton(String str)`**, **`JButton(String str, Icon icon)`**

When the button is pressed, an **ActionEvent** is generated. If several buttons use the same listener, **`getActionCommand()`** tells which one was pressed. For a button with text, the action command is this **text**. For a button with only an icon, it must be set with **setActionCommand()**.

**Java program: three buttons with flags and one listener**

```
import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class ButtonDemo implements ActionListener {
    private final JLabel out = new JLabel("Choose a country");

    ButtonDemo() {
        JFrame f = new JFrame("JButton with icons");
        f.setLayout(new FlowLayout());
        f.setSize(360, 160);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        for (String c : new String[]{"India", "Japan", "France"}) {
            JButton b = new JButton(new ImageIcon(c + ".png"));
            b.setActionCommand(c);                   // the button has no text
            b.addActionListener(this);
            f.add(b);
        }
        f.add(out);
        f.setVisible(true);
    }
    @Override public void actionPerformed(ActionEvent ae) {
        out.setText("You selected " + ae.getActionCommand());
    }
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new ButtonDemo());
    }
}
```

:::fig Three buttons with icons, after a click on the first one
type: draw
size: 460 101
poly 120 7 340 7 340 95 120 95 thin fill=white
poly 120 82 340 82 340 95 120 95 thin fill=grey
text 125 83.8 "JButton with icons" left bold size=6.6
text 309 83.8 "–" center size=7
poly 318.8 86.5 323.2 86.5 323.2 90.9 318.8 90.9 thin fill=white
text 333 83.8 "×" center size=7
poly 140 43 192 43 192 75 140 75 thin fill=blue
poly 148 63 184 63 184 71 148 71 thin fill=cream
poly 148 55 184 55 184 63 148 63 thin fill=white
poly 148 47 184 47 184 55 148 55 thin fill=green
poly 204 43 256 43 256 75 204 75 thin fill=blue
poly 212 47 224 47 224 71 212 71 thin fill=white
poly 224 47 236 47 236 71 224 71 thin fill=pink
poly 236 47 248 47 248 71 236 71 thin fill=white
poly 268 43 320 43 320 75 268 75 thin fill=blue
poly 276 47 288 47 288 71 276 71 thin fill=lav
poly 288 47 300 47 300 71 288 71 thin fill=white
poly 300 47 312 47 312 71 300 71 thin fill=pink
text 230 20 "You selected India" center bold size=6.8
:::

## 3.12.2 JToggleButton

A **JToggleButton** looks like a push button but has **two states**: pushed and released. After a click it stays pushed until it is clicked again, like a light switch.

**`JToggleButton(String str)`** makes a button that is off.

It generates an **ActionEvent** at each click and also an **ItemEvent**, because it can be selected or deselected. In **`itemStateChanged(ItemEvent ie)`** the state is found with:

- `isSelected()` of the button: true if it is pushed, or
- `ie.getStateChange()`: **ItemEvent.SELECTED** or **ItemEvent.DESELECTED**.

JToggleButton is also the superclass of the check box and the radio button. Its model is the class **JToggleButton.ToggleButtonModel**.

```
import java.awt.FlowLayout;
import java.awt.event.ItemEvent;
import javax.swing.*;

public class ToggleDemo {
    ToggleDemo() {
        JFrame f = new JFrame("JToggleButton");
        f.setLayout(new FlowLayout());
        f.setSize(260, 100);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        JToggleButton fan = new JToggleButton("Fan");
        JLabel out = new JLabel("Fan is off");
        fan.addItemListener(ie -> out.setText(
            ie.getStateChange() == ItemEvent.SELECTED ? "Fan is on" : "Fan is off"));
        f.add(fan); f.add(out);
        f.setVisible(true);
    }
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new ToggleDemo());
    }
}
```

:::fig A toggle button: released and pushed
type: draw
size: 460 69
poly 50 7 210 7 210 63 50 63 thin fill=white
poly 50 50 210 50 210 63 50 63 thin fill=grey
text 55 51.8 "JToggleButton" left bold size=6.6
text 179 51.8 "–" center size=7
poly 188.8 54.5 193.2 54.5 193.2 58.9 188.8 58.9 thin fill=white
text 203 51.8 "×" center size=7
poly 76 23.5 116 23.5 116 38.5 76 38.5 thin fill=white
text 96 28.6 "Fan" center bold size=6.8
text 126 26 "Fan is off" left bold size=6.8
poly 250 7 410 7 410 63 250 63 thin fill=white
poly 250 50 410 50 410 63 250 63 thin fill=grey
text 255 51.8 "JToggleButton" left bold size=6.6
text 379 51.8 "–" center size=7
poly 388.8 54.5 393.2 54.5 393.2 58.9 388.8 58.9 thin fill=white
text 403 51.8 "×" center size=7
poly 274 23.5 318 23.5 318 38.5 274 38.5 thin fill=blue
text 296 28.6 "Fan" center bold size=6.8
text 326 26 "Fan is on" left bold size=6.8
:::

## 3.12.3 Check boxes

**JCheckBox** shows a small box with a text. The user can select **any number** of boxes; each is independent of the others.

**`JCheckBox(String str)`**, **`JCheckBox(String str, boolean on)`**

When a box is selected or cleared, an **ItemEvent** is generated. **`getItem()`** of the event returns the box that was changed, and **`isSelected()`** gives the new state.

**Java program: choice of languages**

```
import java.awt.FlowLayout;
import java.awt.event.*;
import javax.swing.*;

public class CheckDemo implements ItemListener {
    private final JLabel out = new JLabel("Select languages");
    private final JCheckBox[] box = {new JCheckBox("C"), new JCheckBox("Java", true),
                                     new JCheckBox("Python")};
    CheckDemo() {
        JFrame f = new JFrame("JCheckBox");
        f.setLayout(new FlowLayout());
        f.setSize(280, 110);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        for (JCheckBox b : box) { b.addItemListener(this); f.add(b); }
        f.add(out);
        f.setVisible(true);
    }
    @Override public void itemStateChanged(ItemEvent ie) {
        JCheckBox now = (JCheckBox) ie.getItem();    // the box that was changed
        String all = "";
        for (JCheckBox b : box) if (b.isSelected()) all += b.getText() + " ";
        out.setText(now.getText() + (now.isSelected() ? " on" : " off") + "; selected: " + all);
    }
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new CheckDemo());
    }
}
```

:::fig Check boxes after a click on Python
type: draw
size: 460 77
poly 130 7 330 7 330 71 130 71 thin fill=white
poly 130 58 330 58 330 71 130 71 thin fill=grey
text 135 59.8 "JCheckBox" left bold size=6.6
text 299 59.8 "–" center size=7
poly 308.8 62.5 313.2 62.5 313.2 66.9 308.8 66.9 thin fill=white
text 323 59.8 "×" center size=7
poly 163.5 38.5 172.5 38.5 172.5 47.5 163.5 47.5 thin fill=white
text 176 38 "C" left bold size=6.8
poly 205.5 38.5 214.5 38.5 214.5 47.5 205.5 47.5 thin fill=white
line 207 43 209 40 thick
line 209 40 214 47 thick
text 218 38 "Java" left bold size=6.8
poly 261.5 38.5 270.5 38.5 270.5 47.5 261.5 47.5 thin fill=white
line 263 43 265 40 thick
line 265 40 270 47 thick
text 274 38 "Python" left bold size=6.8
text 230 16 "Python on; selected: Java Python" center bold size=6.8
:::

:::note Example 3 (state of the boxes)
At the start only Java is selected. The user clicks Python, Java and C, in this order. What does the label show after each click?
**Python on; selected: Java Python**, then **Java off; selected: Python**, then **C on; selected: C Python**. The order in the text is the order of the array, not of the clicks.
:::

## 3.12.4 Radio buttons

**JRadioButton** is used for a group in which **only one** button can be selected at a time.

**`JRadioButton(String str)`**, **`JRadioButton(String str, boolean on)`**

The buttons must be put into a **ButtonGroup** with **`void add(AbstractButton ab)`**. If one is selected, the group switches the old one off. **A ButtonGroup is not a visible container:** each button must also be added to the window.

A radio button generates an **ActionEvent**, an **ItemEvent** and a **ChangeEvent** when the selection changes. Usually the ActionEvent is used.

**Java program: choice of one branch**

```
import java.awt.FlowLayout;
import javax.swing.*;

public class RadioDemo {
    RadioDemo() {
        JFrame f = new JFrame("JRadioButton");
        f.setLayout(new FlowLayout());
        f.setSize(280, 110);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        JLabel out = new JLabel("Select a branch");
        ButtonGroup g = new ButtonGroup();           // only one can be selected
        for (String s : new String[]{"CSE", "ISE", "ECE"}) {
            JRadioButton b = new JRadioButton(s);
            b.addActionListener(ae -> out.setText("You selected " + ae.getActionCommand()));
            g.add(b); f.add(b);
        }
        f.add(out);
        f.setVisible(true);
    }
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new RadioDemo());
    }
}
```

:::fig Radio buttons: only one of the group is selected
type: draw
size: 460 77
poly 130 7 330 7 330 71 130 71 thin fill=white
poly 130 58 330 58 330 71 130 71 thin fill=grey
text 135 59.8 "JRadioButton" left bold size=6.6
text 299 59.8 "–" center size=7
poly 308.8 62.5 313.2 62.5 313.2 66.9 308.8 66.9 thin fill=white
text 323 59.8 "×" center size=7
circle 168 43 4.6 thin fill=white
text 176 38 "CSE" left bold size=6.8
circle 216 43 4.6 thin fill=white
dot 216 43 thick
circle 216 43 1.2 thick fill=grey
text 224 38 "ISE" left bold size=6.8
circle 264 43 4.6 thin fill=white
text 272 38 "ECE" left bold size=6.8
text 230 16 "You selected ISE" center bold size=6.8
:::

| Point | JCheckBox | JRadioButton |
|---|---|---|
| Choice | Any number | Exactly one of a group |
| Symbol | Square | Circle |
| ButtonGroup | Not needed | Necessary |
| Click on a selected button | Switches it off | It stays selected |
| Usual event | ItemEvent | ActionEvent |

# 3.13 A Complete Example: Registration Form

The form uses labels, a text field, radio buttons, a check box and a push button together. Hostel students need no college bus, so the check box is switched off for them.

```
import java.awt.*;
import javax.swing.*;

public class FormDemo {
    FormDemo() {
        JFrame f = new JFrame("Student Registration");
        f.setSize(340, 210);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        JTextField name = new JTextField(12);
        JRadioButton day = new JRadioButton("Day scholar", true), hostel = new JRadioButton("Hostel");
        ButtonGroup g = new ButtonGroup(); g.add(day); g.add(hostel);
        JCheckBox bus = new JCheckBox("College bus");
        JButton save = new JButton("Save");
        JLabel out = new JLabel(" ", JLabel.CENTER);

        hostel.addItemListener(ie -> {               // hostel students need no bus
            bus.setEnabled(!hostel.isSelected());
            if (hostel.isSelected()) bus.setSelected(false);
        });
        save.addActionListener(ae -> {
            if (name.getText().isBlank()) { out.setText("Please enter the name"); return; }
            out.setText(name.getText() + ", " + (day.isSelected() ? "day scholar" : "hostel")
                + (bus.isSelected() ? ", bus" : ""));
        });

        JPanel p = new JPanel(new GridLayout(3, 2)); // 3 rows, 2 columns
        p.add(new JLabel("Name")); p.add(name);
        p.add(day); p.add(hostel);
        p.add(bus); p.add(save);
        f.add(p, BorderLayout.CENTER);
        f.add(out, BorderLayout.SOUTH);
        f.setVisible(true);
    }
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new FormDemo());
    }
}
```

:::fig The registration form after a click on Save
type: draw
size: 460 133
poly 125 7 335 7 335 127 125 127 thin fill=white
poly 125 114 335 114 335 127 125 127 thin fill=grey
text 130 115.8 "Student Registration" left bold size=6.6
text 304 115.8 "–" center size=7
poly 313.8 118.5 318.2 118.5 318.2 122.9 313.8 122.9 thin fill=white
text 328 115.8 "×" center size=7
text 133 92 "Name" left bold size=6.8
poly 231 86 333 86 333 108 231 108 thin fill=white
text 236 92 "Asha" left bold size=6.8
circle 139 69 4.6 thin fill=white
dot 139 69 thick
circle 139 69 1.2 thick fill=grey
text 148 64 "Day scholar" left bold size=6.8
circle 240 69 4.6 thin fill=white
text 249 64 "Hostel" left bold size=6.8
poly 134.5 36.5 143.5 36.5 143.5 45.5 134.5 45.5 thin fill=white
line 136 41 138 38 thick
line 138 38 143 45 thick
text 148 36 "College bus" left bold size=6.8
poly 231 31 333 31 333 51 231 51 thin fill=blue
text 282 38.6 "Save" center bold size=6.8
line 125 25 335 25 thin
text 230 11 "Asha, day scholar, bus" center bold size=6.8
:::

# 3.14 Practice (with answers)

:::panel
1. **What is a peer?** The control of the operating system that belongs to an AWT component.
2. **What do JFC and AWT mean?** Java Foundation Classes; Abstract Window Toolkit.
3. **Which two parts of MVC are joined in the UI delegate?** View and controller.
4. **Which layout does the content pane of a JFrame have?** BorderLayout.
5. **Two labels are added to a JFrame without a region. What is visible?** Only the second one; both were put into CENTER.
6. **How large is the paintable area of a 200 × 100 panel with a border of 3?** 194 × 94 pixels.
7. **Which method is called to draw a component again?** repaint().
8. **What is the action command of new JButton("Save")?** Save.
9. **Three radio buttons can be selected together. What was forgotten?** The ButtonGroup.
10. **Which event does the Enter key in a JTextField generate?** An ActionEvent.
:::

# Quick Revision

:::panel
- AWT: peers, heavyweight. Swing (1997, JFC): lightweight, pluggable look and feel, built on the AWT.
- MVC: model = state, view = look, controller = reaction. Swing: model + UI delegate.
- JComponent is the base of the components. Top-level: JFrame, JDialog, JWindow, JApplet.
- Panes: root, glass, layered, content.
- JFrame: setSize, setDefaultCloseOperation, add, setVisible. Start with invokeLater (EDT).
- Events: source, event object, listener; addXListener.
- Painting: paintComponent with super call; repaint(); getInsets().
- JLabel: text and icon. ImageIcon: picture from a file. JTextField: one line, ActionEvent with Enter.
- AbstractButton: JButton, JToggleButton, JCheckBox, JRadioButton (ButtonGroup).
- ActionEvent: actionPerformed. ItemEvent: itemStateChanged.
:::

# 3.15 Important Exam Questions

:::panel
1. Explain the origin of Swing. What were the problems of the AWT?
2. Differentiate between AWT and Swing.
3. Explain the two key features of Swing.
4. Explain the MVC architecture and the model-delegate architecture of Swing.
5. Explain components and containers. List any ten Swing components.
6. Explain the top-level container panes with a diagram.
7. Write a simple Swing application and explain each step.
8. What is the event dispatching thread? Compare invokeLater() and invokeAndWait().
9. Explain the delegation event model with a diagram.
10. Write a Swing program with two buttons Alpha and Beta that displays "Alpha pressed" or "Beta pressed".
11. Explain painting in Swing. How is the paintable area computed?
12. Explain JLabel and ImageIcon with a program.
13. Explain JTextField with its constructors and a program.
14. Explain JButton and JToggleButton with programs.
15. Explain JCheckBox and JRadioButton with programs. How do they differ?
:::
