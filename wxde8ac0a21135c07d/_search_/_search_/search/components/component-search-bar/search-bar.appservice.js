$gwx80_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_4 || [];
function gz$gwx80_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([3,'search-bar'])
Z([3,'onNavBackIconTap'])
Z([3,'box'])
Z([3,'返回'])
Z([3,'nav_back'])
Z([3,'https://p0.meituan.net/travelcube/70f64616ac69a490607e6bbbd1c99c9a1132.png'])
Z([[7],[3,'showDelInput']])
Z([3,'onSearchBarDelete'])
Z([3,'search-del-input-container'])
Z([3,'删除输入的内容'])
Z([3,'search-del-input-icon'])
Z([3,'https://p0.meituan.net/travelcube/f0ad70a9ef62ae5708f76835c042cf241416.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_4=true;
var x=['./search/components/component-search-bar/search-bar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_4_1()
var oPB=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var aRB=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var tSB=_mz(z,'image',['alt',4,'class',1,'src',2],[],e,s,gg)
_(aRB,tSB)
_(oPB,aRB)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,7,e,s,gg)){lQB.wxVkey=1
var eTB=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var bUB=_mz(z,'image',['alt',10,'class',1,'src',2],[],e,s,gg)
_(eTB,bUB)
_(lQB,eTB)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
_(r,oPB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-search-bar/search-bar.wxml'] = [$gwx80_XC_4, './search/components/component-search-bar/search-bar.wxml'];else __wxAppCode__['search/components/component-search-bar/search-bar.wxml'] = $gwx80_XC_4( './search/components/component-search-bar/search-bar.wxml' );
	;__wxRoute = "search/components/component-search-bar/search-bar";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-search-bar/search-bar.js";define("search/components/component-search-bar/search-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/defineProperty"),a=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var i=a(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),r=require("../../utils/constant"),n=a(require("../../utils/api")),o=require("../../utils/index"),u={pageCid:r.BURIED_POINT_KEY.beforeSearch.cid,initiationSearchButtonMc:r.BURIED_POINT_KEY.beforeSearch.initiationSearchButtonMc,sugSearchButtonMc:r.BURIED_POINT_KEY.beforeSearch.sugSearchButtonMc};Component({properties:{placeholder:{type:String},inputValue:{type:String},focus:{type:Boolean},options:{type:Object}},data:{showDelInput:!1},methods:{onSearchBarTap:function(){var e=this.data.options.entrance,a={keyword:this.data.inputValue||this.data.placeholder||r.DEFAULT_VALUES.searchkey,searchkey:this.data.inputValue||this.data.placeholder||r.DEFAULT_VALUES.searchkey,entrance:e||1,cate_id:this.data.options.cateId||r.DEFAULT_VALUES.cateId,abtest:t({},r.AB_CONSTANT.SEARCH_PAGE_CLICK_SEARCHBAR_MC,"new")};i.default.moduleClick(r.BURIED_POINT_KEY.beforeSearch.searchBarMC,a)},onSearhBarFocus:function(e){var t=(e.detail||{}).height,a=void 0===t?0:t;this.setData({showDelInput:!!this.data.inputValue}),this.triggerEvent("onSearchBarFocused",{keybordHeight:a})},onSearhBarInput:function(e){this.setData({showDelInput:this.data.focus&&!!e.detail.value}),this.triggerEvent("onKeyInput",{value:e.detail.value})},onSearchBarConfirm:function(){this.triggerEvent("onSearchBarConfirm")},onSearchBarDelete:function(){this.setData({showDelInput:!1}),this.triggerEvent("onDelInputTap")},onNavBackIconTap:function(){this.triggerEvent("onNavBackIconTap")},onSearchBarConfirmByButton:function(){this.triggerEvent("onSearchBarConfirm"),this.onSearchBarClickMc()},onSearchBarClickMc:function(){var t=this,a={keyword:this.data.inputValue||this.data.placeholder||r.DEFAULT_VALUES.searchkey,module:"search",abtest:null};n.default.getAbtest().then((function(r){a.abtest=r.data.groupType;var n={};n[u.pageCid]=e({bid:""},a),t.data.inputValue?(n[u.pageCid].bid=u.sugSearchButtonMc,i.default.setTagWithCtx((0,o.getPageCtx)(),"group",n),i.default.moduleClick(u.sugSearchButtonMc,a)):(n[u.pageCid].bid=u.initiationSearchButtonMc,i.default.setTagWithCtx((0,o.getPageCtx)(),"group",n),i.default.moduleClick(u.initiationSearchButtonMc,a))}))}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-search-bar/search-bar.js'});require("search/components/component-search-bar/search-bar.js");