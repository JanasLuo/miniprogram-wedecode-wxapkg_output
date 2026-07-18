$gwx7_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_80 || [];
function gz$gwx7_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'list-wrapper']],[1,'_div']],[1,'data-v-ec1dcce8']],[[2,'?:'],[[7],[3,'isWZQ']],[1,'list-wrapper-wzq'],[1,'']]]])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'tab-bar data-v-ec1dcce8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^switchTab']],[[4],[[5],[[4],[[5],[1,'rankSwitchTab']]]]]]]]])
Z([[7],[3,'rankConfig']])
Z([[7],[3,'rankIndex']])
Z([3,'00e06b87-1'])
Z(z[2])
Z(z[2])
Z([3,'ranklist _div data-v-ec1dcce8'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'handleZXGAppSwipeActionChange']],[[4],[[5],[1,true]]]]]]]]]],[[4],[[5],[[5],[1,'touchend']],[[4],[[5],[[4],[[5],[[5],[1,'handleZXGAppSwipeActionChange']],[[4],[[5],[1,false]]]]]]]]]]])
Z(z[2])
Z([3,'data-v-ec1dcce8 vue-ref'])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'rankSwiperChange']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'rankSwiper'])
Z([3,'250'])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'currSwiperHeight']],[1,'px']]],[1,';']])
Z([3,'listIndex'])
Z([3,'listItem'])
Z(z[5])
Z(z[19])
Z([[2,'!'],[[7],[3,'rankloadding']]])
Z(z[1])
Z(z[2])
Z(z[2])
Z(z[2])
Z([[4],[[5],[[5],[[5],[1,'data-v-ec1dcce8']],[1,'vue-ref-in-for']],[[2,'+'],[[2,'+'],[1,'list'],[[7],[3,'listIndex']]],[1,'-wrapper']]]])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^onStockClick']],[[4],[[5],[[4],[[5],[1,'stockClickReport']]]]]]]],[[4],[[5],[[5],[1,'^toggleIndexFilter']],[[4],[[5],[[4],[[5],[1,'toggleIndexFilter']]]]]]]],[[4],[[5],[[5],[1,'^onShowTeachPop']],[[4],[[5],[[4],[[5],[1,'openTeachPop']]]]]]]]])
Z([3,'etfrank'])
Z([[7],[3,'indexFilter']])
Z([[7],[3,'isEtfBlockShow']])
Z([[7],[3,'rankList']])
Z([1,true])
Z([[2,'+'],[1,'00e06b87-2-'],[[7],[3,'listIndex']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_80=true;
var x=['./pages/market/stock-hq-etf/components/EtfRankBlock/mp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_80_1()
var xMS=_n('view')
_rz(z,xMS,'class',0,e,s,gg)
var oNS=_mz(z,'tabbar',['bind:__l',1,'bind:switchTab',1,'class',2,'data-event-opts',3,'rankConfig',4,'rankIndex',5,'vueId',6],[],e,s,gg)
_(xMS,oNS)
var fOS=_mz(z,'view',['bindtouchend',8,'bindtouchstart',1,'class',2,'data-event-opts',3],[],e,s,gg)
var cPS=_mz(z,'swiper',['bindchange',12,'class',1,'current',2,'data-event-opts',3,'data-ref',4,'duration',5,'style',6],[],e,s,gg)
var hQS=_v()
_(cPS,hQS)
var oRS=function(oTS,cSS,lUS,gg){
var tWS=_v()
_(lUS,tWS)
if(_oz(z,23,oTS,cSS,gg)){tWS.wxVkey=1
var eXS=_mz(z,'etf-rank-top',['bind:__l',24,'bind:onShowTeachPop',1,'bind:onStockClick',2,'bind:toggleIndexFilter',3,'class',4,'data-event-opts',5,'data-ref',6,'indexFilter',7,'isEtfPageShow',8,'rankList',9,'showTag',10,'vueId',11],[],oTS,cSS,gg)
_(tWS,eXS)
}
tWS.wxXCkey=1
tWS.wxXCkey=3
return lUS
}
hQS.wxXCkey=4
_2z(z,21,oRS,e,s,gg,hQS,'listItem','listIndex','listIndex')
_(fOS,cPS)
_(xMS,fOS)
_(r,xMS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/stock-hq-etf/components/EtfRankBlock/mp.wxml'] = [$gwx7_XC_80, './pages/market/stock-hq-etf/components/EtfRankBlock/mp.wxml'];else __wxAppCode__['pages/market/stock-hq-etf/components/EtfRankBlock/mp.wxml'] = $gwx7_XC_80( './pages/market/stock-hq-etf/components/EtfRankBlock/mp.wxml' );
	;__wxRoute = "pages/market/stock-hq-etf/components/EtfRankBlock/mp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/stock-hq-etf/components/EtfRankBlock/mp.js";define("pages/market/stock-hq-etf/components/EtfRankBlock/mp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/stock-hq-etf/components/EtfRankBlock/mp"],{9093:function(t,e,n){var r=n("c813");n.n(r).a},c813:function(t,e,n){},da02:function(t,e,n){n.r(e);var r=n("a34a"),o=n.n(r),i=n("e59c"),a=n("57fb"),c=n("9051");function s(t){return(s="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function f(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),n.push.apply(n,r)}return n}function l(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{};e%2?f(Object(n),!0).forEach((function(e){u(t,e,n[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):f(Object(n)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))}))}return t}function u(t,e,n){return(e=function(t){var e=function(t,e){if("object"!==s(t)||null===t)return t;var n=t[Symbol.toPrimitive];if(void 0!==n){var r=n.call(t,e||"default");if("object"!==s(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===s(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function p(t,e,n,r,o,i,a){try{var c=t[i](a),s=c.value}catch(t){return void n(t)}c.done?e(s):Promise.resolve(s).then(r,o)}function h(t){return function(){var e=this,n=arguments;return new Promise((function(r,o){var i=t.apply(e,n);function a(t){p(i,r,o,a,c,"next",t)}function c(t){p(i,r,o,a,c,"throw",t)}a(void 0)}))}}var k={inject:["hqBridge","IS_ZXG"],components:{EtfRankTop:function(){Promise.all([n.e("/pages/market/stock-hq-etf/common/vendor"),n.e("common/vendor"),n.e("/pages/market/stock-hq-etf/components/EtfRankTop")]).then(function(){return resolve(n("921e"))}.bind(null,n)).catch(n.oe)},Tabbar:function(){n.e("/pages/market/stock-hq-etf/components/Tabbar").then(function(){return resolve(n("d378"))}.bind(null,n)).catch(n.oe)}},props:{isEtfPageShow:{type:Boolean,default:!1}},data:function(){return{rankConfig:[{name:"全部",key:"etf_all"},{name:"宽基指数",key:"etf_scale"},{name:"行业主题",key:"etf_industry_theme"},{name:"跨境投资",key:"etf_overseas"}],rankList:[],rankIndex:0,rankSwiperOption:{followFinger:!0,touchMoveStopPropagation:!1,touchStartPreventDefault:!1,notNextTick:!0,grabCursor:!0,setWrapperSize:!0,mousewheelControl:!0,observeParents:!0,loop:!1,slidesPerView:1,touchAngle:30,resistanceRatio:0},currSwiperHeight:208,rankloadding:!0,sortDirect:"down",sortType:"priceRatio",isSwitchByClick:!1,isReportScroll:!1,isEtfBlockShow:!1,indexFilter:!1}},created:function(){this.indexFilter=this.hqBridge.getStorage("etf_rank_index_filter"),this.getRankData(!0,!0)},computed:{isWZQ:function(){return"wzq"===this.hqBridge.ENV}},watch:{isEtfPageShow:function(t){this.isEtfBlockShow=t}},methods:{openTeachPop:function(){this.$emit("onShowTeachPop")},toggleIndexFilter:function(){this.indexFilter=!this.indexFilter,this.hqBridge.setStorage("etf_rank_index_filter",this.indexFilter),this.getRankData(!0)},getRankData:function(){var t=arguments,e=this;return h(o.a.mark((function n(){var r,a,c,s,f,u;return o.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return r=t.length>0&&void 0!==t[0]&&t[0],a=t.length>1&&void 0!==t[1]&&t[1],n.prev=2,s=(null===(c=e.rankConfig[e.rankIndex])||void 0===c?void 0:c.key)||"etf_all",e.indexFilter&&(s="".concat(s,"_group_by_index")),f={board_type:s,sort_type:e.sortType,direct:e.sortDirect,count:5,offset:0,label:"11,22,21,20,12,23",app:"wzq"===e.hqBridge.ENV?"wzq":"wzqxcx"},n.next=8,i.a.getETFListData(e.hqBridge,f);case 8:u=n.sent,e.rankloadding=!1,u&&0==+u.code&&u.data?(e.rankList=u.data.data||[],e.rankList=e.rankList.map((function(t){return l(l({},t),{},{codeformat:e.getRankCode(t.code),zdfclass:e.getZdpClass(t.zdf),zdfformat:e.getRankInfo(t.zdf)})}))):e.rankList=[],e.$nextTick((function(){r&&e.setSwiperHeight(e.rankIndex)})),a&&e.rankList&&e.rankList.length>0&&(e.hqBridge.report("hq.etfpage.rank_block_show"),e.hqBridge.report("hq.etfpage.".concat(e.rankConfig[e.rankIndex].key,"_rank_tab_show"))),n.next=18;break;case 15:n.prev=15,n.t0=n.catch(2);case 18:case"end":return n.stop()}}),n,null,[[2,15]])})))()},getRankCode:function(t){return t&&"--"!==t?(a.g.splitSymbol(t)||{}).scode:""},getZdpClass:function(t){return t>0?"rise":t<0?"drop":"equal"},getRankInfo:function(t){return t&&"--"!==t?+t>0?"+".concat(t,"%"):"".concat(t,"%"):"--"},setSwiperHeight:function(t){var e=this;this.$nextTick(h(o.a.mark((function n(){var r,i,a;return o.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,e.hqBridge.getEleInfo(".ranktop-wrapper",e);case 2:r=n.sent,i=r.height,a=void 0===i?208:i,t===e.rankIndex&&(e.currSwiperHeight=a);case 6:case"end":return n.stop()}}),n)}))))},gotoETFRankPage:function(){var t,e="".concat((null===(t=this.rankConfig[this.rankIndex])||void 0===t?void 0:t.key)||"etf_all"),n=this.indexFilter?"1":"";c.e.openExtraWebview("https://wzq.tenpay.com/mp/v2/index.html#/etf-all-rank",{curTab:e,indexFilter:n,lite:1,from:"etfRank"}),this.hqBridge.report("hq.etfpage.goto_etfrank_page")},rankSwitchTab:function(t){this.isSwitchByClick=!0,this.rankIndex=t},rankSwiperChange:function(t){var e=(null==t?void 0:t.detail)||{},n=e.current;"touch"!==e.source&&!this.isSwitchByClick||(this.rankIndex=n||0,this.isSwitchByClick=!1,this.rankloadding=!0,this.getRankData(!0,!0),this.hqBridge.report("hq.etfpage.".concat(this.rankConfig[this.rankIndex].key,"_rank_tab_click")),this.isReportScroll=!1)},stockClickReport:function(t){this.hqBridge.report("hq.etfpage.etfList_stock_click",{stockid:t})},handleZXGAppSwipeActionChange:function(t){if(this.IS_ZXG)try{this.$sdk.handleJSTouchEventFirst(t).catch((function(){}))}catch(t){}}}},d=(n("9093"),n("2877")),g=Object(d.a)(k,(function(){var t=this;t.$createElement;t._self._c,t._isMounted||(t.e0=function(e){return e.stopPropagation(),t.gotoETFRankPage()})}),[],!1,null,"ec1dcce8",null);e.default=g.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/stock-hq-etf/components/EtfRankBlock/mp-create-component",{"/pages/market/stock-hq-etf/components/EtfRankBlock/mp-create-component":function(t,e,n){n("543d").createComponent(n("da02"))}},[["/pages/market/stock-hq-etf/components/EtfRankBlock/mp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/stock-hq-etf/components/EtfRankBlock/mp.js'});require("pages/market/stock-hq-etf/components/EtfRankBlock/mp.js");