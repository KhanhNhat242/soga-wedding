import { collections } from '@/content/home'
import { siteConfig } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CollectionCard } from '@/components/collections/CollectionCard'

/**
 * Section 2 — BST The Indoor Sanctuary FW26/27 (F3). Nền paper, 2 thẻ thẳng hàng.
 * Desktop: mỗi thẻ cao đúng 1 màn hình dưới header (100svh − 80px, REQUIREMENTS mục 12).
 */
export function Collections() {
  return (
    <section
      id="bo-suu-tap"
      className="bg-paper py-18 lg:py-24"
    >
      <div className="container-x">
        <SectionHeading
          layout="stack"
          className="items-center text-center"
          title={
            <>
              {siteConfig.collection.name}{' '}
              <span className="text-cement-deep italic">{siteConfig.collection.season}</span>
            </>
          }
          intro={
            <p>
              {nb(
                'Bộ sưu tập theo mùa của SOGA, chụp trọn trong studio. Hai concept, mỗi concept một câu chuyện riêng về ánh sáng và chất liệu.',
              )}
            </p>
          }
        />

        <div className="grid gap-y-14 md:grid-cols-2 md:gap-x-7 lg:h-[calc(100svh-5rem)] lg:min-h-[36rem] lg:gap-x-8">
          {collections.map((c, i) => (
            <CollectionCard key={c.slug} collection={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
