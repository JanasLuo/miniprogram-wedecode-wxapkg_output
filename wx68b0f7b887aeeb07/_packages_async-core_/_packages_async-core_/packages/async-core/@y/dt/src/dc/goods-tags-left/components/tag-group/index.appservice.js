$gwx61_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_37 || [];
function gz$gwx61_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'group-hook'])
Z([[7],[3,'groupStyle']])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([3,'goodsItem'])
Z([[7],[3,'list']])
Z([3,'_id'])
Z([[7],[3,'goodsStyle']])
Z([[6],[[7],[3,'goodsItem']],[3,'_skeleton']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'load',[[9],[[8],'en',[1,'loadGoods']],[[8],'args',[[4],[[5],[[6],[[7],[3,'goodsItem']],[3,'_id']]]]]]])
Z([[6],[[7],[3,'goodsItem']],[3,'itemCardOpt']])
Z(z[8])
Z(z[9])
Z(z[9])
Z([[9],[[8],'buttonClick',[[9],[[8],'en',[1,'handleGoodsBuy']],[[8],'args',[[4],[[5],[[6],[[7],[3,'goodsItem']],[3,'id']]]]]]],[[8],'itemClick',[[8],'en',[1,'handleItemClick']]]])
Z([[6],[[7],[3,'_opt']],[3,'isShowGoodsAddNumber']])
Z([3,'tag-group-text-info-no-margin-top'])
Z([3,'screen-slide'])
Z([3,'group-empty'])
Z([[7],[3,'isEmpty']])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_37=true;
var x=['./packages/async-core/@y/dt/src/dc/goods-tags-left/components/tag-group/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_37_1()
var lWJ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,2,e,s,gg)){aXJ.wxVkey=1
var tYJ=_v()
_(aXJ,tYJ)
var eZJ=function(o2J,b1J,x3J,gg){
var f5J=_n('view')
_rz(z,f5J,'style',6,o2J,b1J,gg)
var c6J=_v()
_(f5J,c6J)
if(_oz(z,7,o2J,b1J,gg)){c6J.wxVkey=1
var h7J=_mz(z,'b',['bind:_init',8,'bind:load',1,'data-t',2],[],o2J,b1J,gg)
_(c6J,h7J)
}
else{c6J.wxVkey=2
var o8J=_mz(z,'a',['_opt',11,'bind:_init',1,'bind:button-click',2,'bind:item-click',3,'data-t',4,'isShowGoodsAddNumber',5,'textClass',6,'type',7],[],o2J,b1J,gg)
_(c6J,o8J)
}
c6J.wxXCkey=1
c6J.wxXCkey=3
c6J.wxXCkey=3
_(x3J,f5J)
return x3J
}
tYJ.wxXCkey=4
_2z(z,4,eZJ,e,s,gg,tYJ,'goodsItem','index','_id')
}
else{aXJ.wxVkey=2
var c9J=_n('view')
_rz(z,c9J,'class',19,e,s,gg)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,20,e,s,gg)){o0J.wxVkey=1
}
else{o0J.wxVkey=2
var lAK=_n('c')
_rz(z,lAK,'bind:_init',21,e,s,gg)
_(o0J,lAK)
}
o0J.wxXCkey=1
o0J.wxXCkey=3
_(aXJ,c9J)
}
aXJ.wxXCkey=1
aXJ.wxXCkey=3
aXJ.wxXCkey=3
_(r,lWJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/goods-tags-left/components/tag-group/index.wxml'] = [$gwx61_XC_37, './packages/async-core/@y/dt/src/dc/goods-tags-left/components/tag-group/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/goods-tags-left/components/tag-group/index.wxml'] = $gwx61_XC_37( './packages/async-core/@y/dt/src/dc/goods-tags-left/components/tag-group/index.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/goods-tags-left/components/tag-group/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/goods-tags-left/components/tag-group/index.js";define("packages/async-core/@y/dt/src/dc/goods-tags-left/components/tag-group/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("+tiH",Object.assign({},require("../../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+tiH":function(t,e,i){i.r(e);var r=i("eijD"),s=i("Fcif"),l=i("9ZMt"),o=i("+Iya"),a=i("R7Zb"),n=i("XVHc"),u=i("82CI"),h={name:"TagGroup",mixins:[Object(a.a)({optDesc:n.a})],props:{},data:()=>({isEmpty:!1,list:[]}),logicData:()=>({fetchedPages:{},slg:""}),computed:{totalPage(){var{opt:{groupItem:{number:t}}}=this;return Math.ceil(t/6)},itemHeight(){var{goodsMargin:t}=this.opt;return+(+t+this.goodsHeight)},goodsHeight(){var{itemCardOpt:t}=this.opt;return+(t&&t.imgHeight||u.b)},groupStyle(){var{groupItem:{height:t},pageMargin:e}=this.opt;return"height:"+l.default.style.useTpx(t)+";padding: 0 "+l.default.style.useTpx(e)},goodsStyle(){var{goodsMargin:t}=this.opt;return"padding: "+l.default.style.useTpx(t/2)+" 0"}},mounted(){this.initObserver(),this.initList()},methods:{initObserver(){var t=this.createIntersectionObserver();t.relativeToViewport({bottom:100,top:-100}).observe(".group-hook",()=>{t.disconnect(),this.loadGoods(1)})},initList(){for(var{number:t}=this.opt.groupItem,e=[],i=0;i<t;i++)e.push({_id:i,_skeleton:!0});this.list=e},hasTagsOpt(t){var e,i,r;return(null==(e=t.itemCardOpt)||null==(i=e.tagsOpt)||null==(r=i.list)?void 0:r.length)>0},hasExtOpt(t){var e,i,r;return(null==(e=t.itemCardOpt)||null==(i=e.extOpt)||null==(r=i.list)?void 0:r.length)>0&&!this.isExtOptEmpty(t)},isExtOptEmpty(t){var e,i,r,s,l,o,a;return 1===(null==(e=t.itemCardOpt)||null==(i=e.extOpt)||null==(r=i.list)?void 0:r.length)&&""===(null==(s=t.itemCardOpt)||null==(l=s.extOpt)||null==(o=l.list[0])||null==(a=o.title)?void 0:a.trim())},hasSubTitleOpt(t){var e,i;return(null==(e=t.itemCardOpt)||null==(i=e.subTitleOpt)?void 0:i.title)&&!this.isSubTitleOptEmpty(t)},isSubTitleOptEmpty(t){var e,i,r;return""===(null==(e=t.itemCardOpt)||null==(i=e.subTitleOpt)||null==(r=i.title)?void 0:r.trim())},fetchList(t){void 0===t&&(t=1);var{opt:{kdtId:e,appId:i,offlineId:r,groupItem:{alias:a,number:n}}}=this;if(0!=+n)return Object(o.a)({page:t,alias:a,json:1,offlineId:r,kdt_id:e,app_id:i,pageSize:6,activityPriceIndependent:1,needOPriceAndTagsOpt:1,supportCombo:!0,excludedComboSubType:["none"]}).then(e=>{var i,r,o,{itemCardOpt:n,goodsMargin:h}=this.opt,{list:d,hasMore:g}=e,p=d||[];this.slg=null==(i=p[0])||null==(r=i.itemCardOpt)||null==(o=r.extraInfo)?void 0:o.slg;var c=6*(+t-1),m=c+6-1,v={};p.forEach((t,e)=>{var i=c+e,r=this.hasTagsOpt(t),o=this.hasSubTitleOpt(t),a=this.hasExtOpt(t),d=this.goodsHeight+ +h;r&&o&&a&&(d+=u.c),v[i]=this.merge({_id:i,_skeleton:!1,itemCardOpt:Object(s.a)({},n,{cardStyle:"height:"+l.default.style.useTpx(d-h),isTagsShow:r}),_height:d},t),this.isSubTitleOptEmpty(v[i])&&delete v[i].itemCardOpt.subTitleOpt,this.isExtOptEmpty(v[i])&&delete v[i].itemCardOpt.extOpt});var O=0;this.list=this.list.map(t=>{var e,{_id:i}=t;return O+=(null==(e=v[i])?void 0:e._height)||t._height||this.itemHeight,v[i]||t}),this.list=this.list.filter(t=>{var e=!0;if(g){var{_id:i}=t;i>=c&&i<=m&&(e=!t._skeleton)}else e=!(t._id>=c)||!t._skeleton;return e||(O-=this.itemHeight),e}),this.$emit("set-height",{alias:a,number:this.list.length,tagGroupHeight:O})});this.isEmpty=!0},merge(t,e){if(null===t)return null;if(!e)return t;if("object"==typeof t&&"object"==typeof e){var i={};for(var r of Object.keys(t))"object"==typeof t[r]&&"object"==typeof e[r]?i[r]=this.merge(t[r],e[r]):void 0===e[r]?i[r]=t[r]:i[r]=e[r];for(var s of Object.keys(e))void 0===i[s]&&(i[s]=e[s]);return i}return"object"!=typeof t?e:t},loadGoods(t){var e=this;return Object(r.a)(function*(){var i=Math.floor(t/6)+1;if(!e.fetchedPages[i]){var r=Object(s.a)({},e.fetchedPages);r[i]=!0,e.fetchedPages=r;try{yield e.fetchList(i)}catch(t){r[i]=!1,e.fetchedPages=r}for(var l=!0,o=1;o<=e.totalPage;o++)e.fetchedPages[o]||(l=!1);l&&0===e.list.length&&(e.isEmpty=!0)}})()},handleItemClick(t){this.openDetailLogger(t);var{link:e={}}=t,{query:i={}}=e;this.$emit("item-click",Object(s.a)({},t,{link:Object(s.a)({},e,{query:Object(s.a)({slg:this.slg},i)})}))},openDetailLogger(t){try{var e=this.getLoggerComponentName();if(!["limitdiscount","groupon","tag_list_left"].includes(e))return;var{itemId:i,id:r}=t;if(!i&&!r)return;this.sendComponentLogger("logger",{et:"click",ei:"open_goods",en:"打开商品详情",params:{component:e,goods_id:i||r,banner_id:this.getBannerId(),slg:this.slg}})}catch(t){}},handleGoodsBuy(t,e){this.clickBuyButtonLogger(),this.$emit("buy",Object(s.a)({id:t},e.detail))},clickBuyButtonLogger(){try{var t=this.getLoggerComponentName();if(!["limitdiscount","groupon","tag_list_left"].includes(t))return;this.sendComponentLogger("logger",{et:"click",ei:"click_buy",en:"点击购买",params:{component:t,banner_id:this.getBannerId(),slg:this.slg}})}catch(t){}}},ud:!0};e.default=l.default.component(h)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/goods-tags-left/components/tag-group/index.js'});require("packages/async-core/@y/dt/src/dc/goods-tags-left/components/tag-group/index.js");