import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MaskIcon } from '../../../../shared/ui/mask-icon/mask-icon';
import { PlaceCategory } from '../../models/place-category';
import { PlaceSearch } from '../../models/place-search';

/** The value an empty <select> option sends, meaning "no filter". */
const ANY = '';

@Component({
  selector: 'app-search-bar',
  imports: [ReactiveFormsModule, MaskIcon],
  templateUrl: './search-bar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class SearchBar {
  readonly categories = input.required<readonly PlaceCategory[]>();
  readonly governorates = input.required<readonly string[]>();
  readonly searched = output<PlaceSearch>();

  protected readonly anyValue = ANY;
  protected readonly form = inject(NonNullableFormBuilder).group({
    query: '',
    categoryId: ANY,
    governorate: ANY,
  });

  protected submit(): void {
    const { query, categoryId, governorate } = this.form.getRawValue();
    this.searched.emit({
      query: query.trim(),
      categoryId: categoryId === ANY ? null : categoryId,
      governorate: governorate === ANY ? null : governorate,
    });
  }
}
