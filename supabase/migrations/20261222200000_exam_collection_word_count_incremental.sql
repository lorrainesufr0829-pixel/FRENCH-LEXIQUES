-- Keep exam collection word counts correct without rescanning the full
-- vocabulary table once for every inserted or deleted word.
CREATE OR REPLACE FUNCTION public.refresh_exam_collection_word_count()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'pg_catalog', 'public'
AS $function$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.exam_collections
      SET word_count = word_count + 1,
          updated_at = now()
      WHERE id = NEW.collection_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.exam_collections
      SET word_count = word_count - 1,
          updated_at = now()
      WHERE id = OLD.collection_id;
    RETURN OLD;
  ELSIF TG_OP = 'UPDATE' THEN
    IF OLD.collection_id IS DISTINCT FROM NEW.collection_id THEN
      UPDATE public.exam_collections
        SET word_count = word_count - 1,
            updated_at = now()
        WHERE id = OLD.collection_id;

      UPDATE public.exam_collections
        SET word_count = word_count + 1,
            updated_at = now()
        WHERE id = NEW.collection_id;
    ELSIF ROW(
      NEW.word, NEW.meaning_zh, NEW.meaning_en, NEW.meaning_fr,
      NEW.part_of_speech, NEW.example_fr, NEW.example_translation,
      NEW.topic, NEW.sort_order
    ) IS DISTINCT FROM ROW(
      OLD.word, OLD.meaning_zh, OLD.meaning_en, OLD.meaning_fr,
      OLD.part_of_speech, OLD.example_fr, OLD.example_translation,
      OLD.topic, OLD.sort_order
    ) THEN
      UPDATE public.exam_collections
        SET updated_at = now()
        WHERE id = NEW.collection_id;
    END IF;
    RETURN NEW;
  END IF;

  RETURN NULL;
END;
$function$;
