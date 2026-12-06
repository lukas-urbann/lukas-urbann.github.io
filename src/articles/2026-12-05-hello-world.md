---
title: Hello, world
description: A first post to try out the articles section. Edit it, or delete it once the real ones arrive.
lang: en
---

This is a **sample article**. It lives in `src/articles/2026-12-05-hello-world.md`, and everything you see here is plain Markdown. The date comes from the start of the file name, and the address of this page from the rest of it.

## Why a place for writing

Not every idea turns into a project. Some are just a thought after a long debugging session, a note about a game jam, or something worth remembering in a year. This is the place for those.

## What you can use

- Headings with `##` and `###`
- Lists like this one, and numbered lists
- [Links](https://github.com/lukas-urbann), *emphasis* and **bold text**
- Images: put them in `page/img/articles/` and write `![description](/page/img/articles/name.webp)`

> Quotes look like this. Handy for a line from a book or a talk.

Code blocks keep their formatting:

```csharp
public class Health : MonoBehaviour
{
    [SerializeField] private int max = 100;
    private int current;

    private void Awake() => current = max;

    public void TakeDamage(int amount)
    {
        current = Mathf.Max(current - amount, 0);
        if (current == 0) Destroy(gameObject);
    }
}
```

---

That's it. Write a new `.md` file next to this one and it shows up on the articles page after the next build.
