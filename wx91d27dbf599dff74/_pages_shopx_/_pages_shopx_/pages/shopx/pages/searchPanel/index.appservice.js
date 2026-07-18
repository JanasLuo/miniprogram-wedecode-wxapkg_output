$gwx61_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_3 || [];
function gz$gwx61_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_3=true;
var x=['./pages/shopx/pages/searchPanel/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_3_1()
var t1=e_[x[0]].i
_ai(t1,x[1],e_,x[0],1,1)
var e2=_v()
_(r,e2)
var b3=_oz(z,1,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],2,14)
t1.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shopx/pages/searchPanel/index.wxml'] = [$gwx61_XC_3, './pages/shopx/pages/searchPanel/index.wxml'];else __wxAppCode__['pages/shopx/pages/searchPanel/index.wxml'] = $gwx61_XC_3( './pages/shopx/pages/searchPanel/index.wxml' );
	;__wxRoute = "pages/shopx/pages/searchPanel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/shopx/pages/searchPanel/index.js";define("pages/shopx/pages/searchPanel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../app"),(wx.webpackNewShopJsonp=wx.webpackNewShopJsonp||[]).push([[948],{7186:function(e,n,o){var r=o(2180),t=o(1413),a=o(7294),s=o(2954),i=o.n(s),c=o(1515),l=o(7494),d=o(9439),u=o(4184),h=o.n(u),_={"hot-words":"index-module__hot-words___l7W6j","word-item":"index-module__word-item___LYsI_",icon:"index-module__icon___uGi1o","icon-hot":"index-module__icon-hot___YYSFv","icon-new":"index-module__icon-new___Y2DHP","icon-promotion":"index-module__icon-promotion___YM_E3"},p=o(5893),m=void 0,f=function(e){var n=e.source,o=e.className,r=e.onClickItem,t=function(e,n){"function"==typeof r&&r(e,n)},a=function(e,n){return(0,p.jsx)(c.G7,{className:_["word-item"],onClick:t.bind(m,e,n),children:(null===e||void 0===e?void 0:e.text)||e},n)},s=function(e,n){if(e.source&&e.text){if("seller_cfgwords"===e.source){var o=e.seller_cfgtype,r="";return"1"==o?r=h()(_.icon,_["icon-hot"]):"2"==o?r=h()(_.icon,_["icon-new"]):"3"==o&&(r=h()(_.icon,_["icon-promotion"])),(0,p.jsxs)(c.G7,{className:_["word-item"],onClick:t.bind(m,e,n),children:[r&&(0,p.jsx)(c.G7,{className:r}),e.text]},n)}return a(e,n)}return a(e,n)};return n&&n.length>0?(0,p.jsx)(c.G7,{className:h()(_["hot-words"],o),children:n.map(function(e,n){return s(e,n)})}):null},v=o(4165),x=o(5861),g={"guess-words":"index-module__guess-words___S4h0i","word-item":"index-module__word-item____aBhG"},w=function(e){var n=e.wordList,o=e.className,r=e.style,t=e.onItemClick;return n&&n.length>0?(0,p.jsx)(c.G7,{style:r,className:h()(g["guess-words"],o),children:n.map(function(e,n){return(0,p.jsx)(c.xv,{className:g["word-item"],onClick:function(){"function"==typeof t&&t(e)},children:e.keyword},n)})}):null},j=o(3138),I=o(8193),b=o(3415),y={"search-bar-wrapper":"index-module__search-bar-wrapper___I_1TX","search-bar-bg":"index-module__search-bar-bg___ZWo6C","d-shop-header":"index-module__d-shop-header___SKDE8","d-shop-search":"index-module__d-shop-search___roPsk","d-arrow":"index-module__d-arrow___LEMRK","d-search-content":"index-module__d-search-content___Xqd75","icon-search":"index-module__icon-search___nSyV2"},N=function(e){var n=b.CO.info.sysInfo,o=n.actualNavBarHeight,r=n.statusBarHeight,s=n.capsulePosition,l=n.screenWidth,u=e.className,_=e.defaultKeyword,m=e.placeholder,f=e.searchBigBgImgUrl,g=e.onConfirm,N=(0,a.useState)([]),S=(0,d.Z)(N,2),k=S[0],C=S[1],G=(0,a.useState)(decodeURIComponent(_)),q=(0,d.Z)(G,2),Z=q[0],B=q[1],P=(0,a.useRef)(null),W=f?{background:"url(".concat(decodeURIComponent(f),") no-repeat")}:{},H=function(e){var n=arguments.length>1&&void 0!==arguments[1]&&arguments[1];C([]),n&&B(e),"function"==typeof g&&g(e)},T=(0,I.P2)(function(e,n){j.Z.guessWords(e).then(n)},200),O=function(){var e=(0,x.Z)((0,v.Z)().mark(function e(n){return(0,v.Z)().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:T(n,function(e){if(e.ok){var n,o=(null===e||void 0===e||null===(n=e.result)||void 0===n||null===(n=n.words)||void 0===n?void 0:n.wordList)||[];C(o)}});case 1:case"end":return e.stop()}},e)}));return function(n){return e.apply(this,arguments)}}();return(0,p.jsxs)(c.G7,{className:h()(y["search-bar-wrapper"],u),children:[(0,p.jsx)(c.G7,{className:y["search-bar-bg"],style:(0,t.Z)({height:r+o},W)}),(0,p.jsx)(c.G7,{className:h()(y["d-shop-header"],"flexible-vertical-center-box"),style:{paddingTop:r},children:(0,p.jsxs)(c.G7,{className:y["d-shop-search"],style:{paddingRight:l-s.left,height:o},children:[(0,p.jsx)(c.G7,{className:y["d-arrow"],onClick:function(){i().navigateBack()}}),(0,p.jsxs)(c.G7,{className:y["d-search-content"],style:{height:o-12,lineHeight:o-12},children:[(0,p.jsx)(c.G7,{className:y["icon-search"]}),(0,p.jsx)(c.II,{value:Z,ref:P,type:"text",confirmType:"search",onInput:function(e){""!=e.detail.value&&(B(e.detail.value),O(e.detail.value))},onFocus:function(e){""!=e.detail.value&&O(e.detail.value)},onConfirm:function(e){H(e.detail.value||m)},placeholder:m,maxlength:20,placeholderStyle:"color:#cfcfd3"})]})]})}),(0,p.jsx)(w,{style:{top:r+o},wordList:k,onItemClick:function(e){H(e.keyword,!0)}})]})};N.defaultProps={defaultKeyword:"",placeholder:"搜本店",className:"",searchBigBgImgUrl:""};var S=N,k=o(2403),C=o(7543),G={"d-search-wrapper":"index-module__d-search-wrapper___XyA7b","d-search-title":"index-module__d-search-title___bCe3r"},q=function(e){e.changeSearchHotStateFn;var n,o,r=(0,s.useRouter)(),t=(null===r||void 0===r?void 0:r.params)||{},i=(null===(n=b.CO.info.queryInfo)||void 0===n?void 0:n.shopId)||t.shopId,u=(null===(o=b.CO.info.queryInfo)||void 0===o?void 0:o.venderId)||t.venderId,h=t.shopName||"",_=t.bigBgImgUrl||!1,m=(0,a.useState)([]),v=(0,d.Z)(m,2),x=v[0],g=v[1],w=(0,a.useState)({}),I=(0,d.Z)(w,2),y=I[0],N=I[1];(0,a.useEffect)(function(){var e="".concat(i).concat(u),n=(0,l.Np)(e),o=Date.now();if(n){var r=n.showTime,t=n.list;o-r<=36e5?(g(t),N(t[0])):q(e,o)}else q(e,o)},[]);var q=function(e,n){j.Z.getHotWords().then(function(o){if(o.ok&&o&&o.result){var r,t=(null===(r=o.result)||void 0===r?void 0:r.hotWordsItems)||[];g(t),(0,l.VH)(e,{showTime:n,list:t}),t.length>0&&N(t[0])}})},Z=function(e){var n=e&&""!=e?e:(null===y||void 0===y?void 0:y.text)||"";k.W.jdJumpToShopSearch({shopId:"".concat(i),venderId:"".concat(u),keyword:n,shopName:h,logEventInfo:{eventId:C.km,jsonParam:{shopId:i,keyword:n}}})};return(0,p.jsxs)(c.G7,{className:G["d-search-wrapper"],children:[(0,p.jsx)(S,{searchBigBgImgUrl:_,placeholder:(null===y||void 0===y?void 0:y.text)||"",onConfirm:function(e,n){Z(e)}}),x.length>0?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(c.xv,{className:G["d-search-title"],children:"热搜"}),(0,p.jsx)(f,{source:x,onClickItem:function(e){Z((null===e||void 0===e?void 0:e.text)||e)}})]}):null]})};q.defaultProps={changeSearchHotStateFn:null};var Z=q,B=o(838),P=o(5452),W={"d-search-panel":"index-module__d-search-panel___gNnpW"},H=function(e){var n=(0,s.useRouter)(),o=(null===n||void 0===n?void 0:n.params)||{},r=(0,l.qD)(o),i=r.bigBgImgUrl||!1;(0,a.useEffect)(function(){!i&&(0,B.AG)(),b.CO.updatePageAndLogInfo({query:r}),k.W.updateInfo((0,t.Z)((0,t.Z)({},r),{},{params:r}),P.Rs.WX_SHOP_HOME,P.wE.WX_JDGW_SHOP)},[]);var d=(0,t.Z)((0,t.Z)({},e),r);return(0,p.jsx)(c.G7,{className:W["d-search-panel"],children:(0,p.jsx)(Z,(0,t.Z)({},d))})},T={navigationBarTitleText:"店铺搜索",navigationStyle:"custom",navigationBarTextStyle:"black",enableShareAppMessage:!0,usingComponents:{"nav-bar":"../../../../components/nav-bar/nav-bar"}};H.enableShareAppMessage=!0,Page((0,r.createPageConfig)(H,"pages/searchPanel/index",{root:{cn:[]}},T||{}))},4660:function(e){e.exports=require("../../../../api/Ptag/report_manager.js")},1941:function(e){e.exports=require("../../../../api/reportGDT.js")},3065:function(e){e.exports=require("../../../../common/biz.js")},5206:function(e){e.exports=require("../../../../common/finger-report/index.js")},6e3:function(e){e.exports=require("../../../../common/login/login.js")},6478:function(e){e.exports=require("../../../../common/navigator.js")},5664:function(e){e.exports=require("../../../../common/request/params-sign.js")},1962:function(e){e.exports=require("../../../../common/user_info.js")},2918:function(e){e.exports=require("../../../../components/subscribe-guider/helper.js")}},function(e){var n=function(n){return e(e.s=n)};e.O(0,[107,216,592],function(){return n(7186)}),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/shopx/pages/searchPanel/index.js'});require("pages/shopx/pages/searchPanel/index.js");