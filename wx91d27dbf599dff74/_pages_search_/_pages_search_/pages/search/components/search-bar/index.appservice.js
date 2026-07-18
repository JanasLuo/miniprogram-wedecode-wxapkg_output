$gwx29_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_15 || [];
function gz$gwx29_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'inNav']],[1,'height: 100%'],[1,'']])
Z([a,[3,'searchbar '],[[7],[3,'specialStyle']],[3,' '],[[2,'?:'],[[7],[3,'openSilverHair']],[1,'searchbar-silverhair'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'inNav']],[1,'in-nav'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[2,'&&'],[[7],[3,'isTopicGray']],[[7],[3,'isActive']]],[[2,'&&'],[[7],[3,'isTopicListGray']],[[2,'!'],[[7],[3,'isActive']]]]],[1,'searchbar-new'],[1,'']]])
Z([3,'searchbar-extra'])
Z([[2,'?:'],[[7],[3,'inNav']],[1,'searchbar-box'],[1,'searchbar-box-old']])
Z([a,[[2,'?:'],[[2,'&&'],[[7],[3,'inNav']],[[7],[3,'isIOS']]],[1,'margin-top: -3px;'],[1,'']],[3,';'],[[2,'?:'],[[2,'&&'],[[7],[3,'inNav']],[[2,'!'],[[7],[3,'keyword']]]],[1,'padding-right:60px'],[1,'']]])
Z([[7],[3,'isActive']])
Z([[2,'&&'],[[7],[3,'isActive']],[[7],[3,'keyword']]])
Z([[2,'&&'],[[7],[3,'isActive']],[[7],[3,'inNav']]])
Z([[2,'!'],[[7],[3,'isActive']]])
Z([3,'searchbar-act'])
Z([[2,'&&'],[[7],[3,'isActive']],[[2,'!'],[[7],[3,'inNav']]]])
Z(z[9])
Z([3,'bubble'])
Z(z[12])
Z(z[12])
Z([[7],[3,'hadKeyWord']])
Z(z[5])
Z([[7],[3,'isO2OActive']])
Z([[7],[3,'isTopicGray']])
Z([[7],[3,'keyword']])
Z([[7],[3,'navHeight']])
Z([[7],[3,'openSilverHair']])
Z([[7],[3,'scene']])
Z([3,'onQuickInput'])
Z([3,'onPvidChange'])
Z(z[12])
Z([3,'onVersionChange'])
Z(z[5])
Z(z[19])
Z(z[21])
Z(z[22])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_15=true;
var x=['./pages/search/components/search-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_15_1()
var eFI=_n('view')
_rz(z,eFI,'style',0,e,s,gg)
var bGI=_n('view')
_rz(z,bGI,'class',1,e,s,gg)
var oHI=_n('slot')
_rz(z,oHI,'name',2,e,s,gg)
_(bGI,oHI)
var xII=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oJI=_v()
_(xII,oJI)
if(_oz(z,5,e,s,gg)){oJI.wxVkey=1
}
var fKI=_v()
_(xII,fKI)
if(_oz(z,6,e,s,gg)){fKI.wxVkey=1
}
var cLI=_v()
_(xII,cLI)
if(_oz(z,7,e,s,gg)){cLI.wxVkey=1
}
var hMI=_v()
_(xII,hMI)
if(_oz(z,8,e,s,gg)){hMI.wxVkey=1
}
oJI.wxXCkey=1
fKI.wxXCkey=1
cLI.wxXCkey=1
hMI.wxXCkey=1
_(bGI,xII)
var oNI=_n('view')
_rz(z,oNI,'class',9,e,s,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,10,e,s,gg)){cOI.wxVkey=1
}
else{cOI.wxVkey=2
var oPI=_n('slot')
_rz(z,oPI,'name',11,e,s,gg)
_(cOI,oPI)
}
cOI.wxXCkey=1
_(bGI,oNI)
_(eFI,bGI)
var lQI=_mz(z,'smart-box',['bind:hot-word-ready',12,'bind:isMidTopicGray',1,'bind:search',2,'hadKeyWord',3,'isActive',4,'isO2o',5,'isTopicGray',6,'keyword',7,'navHeight',8,'openSilverHair',9,'scene',10],[],e,s,gg)
var aRI=_mz(z,'smart-list',['bind:keyword-change',23,'bind:pvid-change',1,'bind:search',2,'bind:version-change',3,'isActive',4,'keyword',5,'openSilverHair',6,'scene',7],[],e,s,gg)
_(lQI,aRI)
_(eFI,lQI)
_(r,eFI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_15";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/search-bar/index.wxml'] = [$gwx29_XC_15, './pages/search/components/search-bar/index.wxml'];else __wxAppCode__['pages/search/components/search-bar/index.wxml'] = $gwx29_XC_15( './pages/search/components/search-bar/index.wxml' );
	;__wxRoute = "pages/search/components/search-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/search-bar/index.js";define("pages/search/components/search-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e,r){return e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},r=function(){function t(t,e){var r=[],i=!0,o=!1,a=void 0;try{for(var s,n=t[Symbol.iterator]();!(i=(s=n.next()).done)&&(r.push(s.value),!e||r.length!==e);i=!0);}catch(t){o=!0,a=t}finally{try{!i&&n.return&&n.return()}finally{if(o)throw a}}return r}return function(e,r){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i=require("../../../../common/wqvue/indexv1.2"),o=require("../../model/smartbox.js"),a=require("../../constants/sf.js"),s=require("../../constants/ptag"),n=require("../../common/js/utils"),c=require("../../list/managers/report.manager.js"),u=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e.default=t,e}(require("./commands.js")),h=require("../../common/js/base"),l={options:{multipleSlots:!0},props:{scene:{type:String,value:""},isO2o:{type:Boolean,value:!1},keyword:{type:String,value:""},darkWords:{type:Object,value:{}},isActive:{type:Boolean,value:!1},darkList:{type:Array,value:""},extraKeys:{type:Array,value:[]},specialStyle:{type:String,value:""},category:{type:Object,value:{}},navHeight:{type:Number,value:0},inNav:{type:Boolean,value:!0},isTopicGray:{type:Boolean,value:!1},isTopicListGray:{type:Boolean,value:!1},openSilverHair:{type:Boolean,value:!1}},data:{isFocus:!0,cursor:0,darkItem:"",darkTimeout:"",scrollLeft:0,isIOS:"ios"===n.systemInfo.platform,hadKeyWord:!1},computed:{placeholder:function(){var t=this.darkItem&&this.darkItem.showKey||"搜索京东商品/店铺";return this.category&&this.category.id&&(t=this.category.name||""),t},isO2OActive:function(){return this.isO2o}},watch:{isActive:function(t){var e=this;if(this.$clearTimeout(this.focusTimeout),this.focusTimeout=this.$setTimeout(function(){e.isFocus=!!t},150),t){var r=this.darkList||[];if(1==r.length)this.darkItem=r[0];else if(r.length>1){!function t(i,o){e.darkItem=r[o],e.darkTimeout=e.$setTimeout(function(){t(i,(o+1)%i.length)},8e3)}(r,0)}}else this.$clearTimeout(this.darkTimeout)},keyword:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";this.cursor=t.length,this._scrollToRight()},extraKeys:function(){this._scrollToRight()}},detached:function(){this.$clearTimeout(this.darkTimeout)},methods:{_scrollToRight:function(){var t=this;this.isActive||(this.$clearTimeout(this._scrollTimeout),this._scrollTimeout=this.$setTimeout(function(){if(n.ENV.isXcx){var e=t.createSelectorQuery();e.select(".searchbar-tags").boundingClientRect(),e.selectAll(".searchbar-tag").boundingClientRect(),e.exec(function(e){var i=r(e,2),o=i[0],a=void 0===o?{}:o,s=i[1],n=void 0===s?[]:s;a=a||{};var c=(n=n||[]).reduce(function(t,e){return t+=e.width+3},0)-a.width;t.scrollLeft=c>0?c+30:0})}else{var i=document.querySelector(".searchbar-tags"),o=document.querySelectorAll(".searchbar-tag"),a=Array.from(o).reduce(function(t,e){return t+=e.clientWidth+3},0)-i.clientWidth;t.scrollLeft=a>0?a+30:0}},30))},_focus:function(){this.isFocus=!0},_blur:function(){this.isFocus=!1},_active:function(){this.$emit("active")},_change:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";this.$emit("keyword-change",{value:t})},_search:function(){var t=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=!1,l="",d="",m="";if(!(r=r.trim()||"")){if("搜索京东商品/店铺"==this.placeholder)return void this.$setTimeout(function(){return t._focus()},300);var y=(0,n.decode)(this.darkItem.url);if(y){(0,c.reportClick)("CLICK_SMARTBOX_SEARCH_DARK_URL");var f=y.match(/^https?:\/\/wq.jd.com\/wxapp(\/pages\/.*)$/);return(0,h.xgoto)({xcx:h.JD.url.addUrlParam(f&&f[1]?f[1]:y,{ptag:s.CLICK_SMARTBOX_SEARCH_DARK_URL})})}r=this.darkItem.searchKey,l=this.darkItem.customId||"",d=this.darkItem.advertId||"",m=this.darkItem.entrance||"",i=!0}"object"===(void 0===u?"undefined":e(u))&&u.isCommandCode(r)?u.cmdProcessHandle(r):(r.match(/catid_str,,(\d+)/)||(0,o.setHistoryWords)(r),this.$emit("search",{key:r,as:1,customId:l,advertId:d,entrance:m,sf:i?a.SF_SEARCH_NAME:a.SF_SEARCH_BAR,ptag:i?s.CLICK_SMARTBOX_SEARCH_DARK:s.CLICK_SMARTBOX_SEARCH}),(0,c.reportClick)(i?"CLICK_SMARTBOX_SEARCH_DARK":"CLICK_SMARTBOX_SEARCH",{ss_key:r,drop_ver:this._version,pvid:this._pvid},{eparam:r+"_"+(i?1:0)}))},onDelete:function(t){var e=t.currentTarget.dataset,r=e.type,i=e.index,o=this.extraKeys||[];if("keyword"===r){var a=o[0];a?(this._change(a.tagname),this.$emit("extra-key-remove",{index:0})):(this._change(""),this._active())}else this.$emit("extra-key-remove",{index:i});(0,c.reportClick)("CLICK_SMARTBOX_DELETE",{},{pparam:this.keyword})},onActive:function(){var t=(this.extraKeys||[]).map(function(t){return t.tagname});t.unshift(this.keyword),this._change(t.join(" ")),this._active(),(0,c.reportClick)("CLICK_SMARTBOX_ACTIVE",{},{pparam:this.keyword})},onCancel:function(){},onInput:function(t){var e=t.detail.value;this._change(e),this.hadKeyWord=!!e},onFocus:function(){(0,c.reportClick)("CLICK_SMARTBOX_FOCUS"),this.keyword?this.hadKeyWord=!0:this.hadKeyWord=!1},onBlur:function(){this._blur()},onClear:function(){var t=this;this._change(""),this.$setTimeout(function(){return t._focus()},300),(0,c.reportClick)("W_jdgwxcx_searchresult_SmartboxDeleteKey",{},{eparam:{SubPage:"SearchBox",keyWord:this.keyword},pageId:"W_jdgwxcx_searchresult"})},dealExpMtaParams:function(e){var r,i="1104"==this.darkItem.entrance?this.darkItem.customId:"",o=i?"ai":this.darkItem.config?"act":"hot",a=(r={SubPage:"SearchBox"},t(r,e,this.keyword),t(r,"aihotspot_id",i),t(r,"showword",this.darkItem.showKey||this.keyword),t(r,"type",o),r),s=(this.darkWords&&this.darkWords[0]||{}).searchKey;return i&&(!this.keyword&&s&&(a=Object.assign({},a,t({},e,s))),this.keyword&&this.keyword!=s&&(a.aihotspot_id="",a.type="",a.showword="")),a},onConfrim:function(t){var e=t.detail.value;this._search(e);try{var r=this.dealExpMtaParams("keyWord");(0,c.reportClick)("W_jdgwxcx_searchresult_SmartboxSearch",{},{eparam:r,pageId:"W_jdgwxcx_searchresult"})}catch(t){console.log(t)}},onSearch:function(){this._search(this.keyword)},onBtnSearch:function(){this._search(this.keyword);try{var t=this.dealExpMtaParams("keyword");(0,c.reportClick)("CLICK_SEARCH_BUTTEN",{},{eparam:t,pageId:"W_jdgwxcx_searchresult"})}catch(t){console.log(t)}},bubble:function(t){this.$emit(t.type,t.detail)},onQuickInput:function(t){var e=this;this.$setTimeout(function(){return e._focus()},300),this.bubble(t)},onVersionChange:function(t){this._version=t.detail.version||"",this.bubble(t)},onPvidChange:function(t){this._pvid=t.detail.pvid||""}}};new i.WqComponent(l,"search-bar");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/search-bar/index.js'});require("pages/search/components/search-bar/index.js");