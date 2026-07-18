$gwx29_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_64 || [];
function gz$gwx29_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navList']],[[2,'>'],[[6],[[7],[3,'navList']],[3,'length']],[1,0]]],[[7],[3,'isShowNav']]])
Z([3,'pnc__scroll'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_64=true;
var x=['./zhenguo/pages/product/com/nav.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_64_1()
var c2N=_v()
_(r,c2N)
if(_oz(z,0,e,s,gg)){c2N.wxVkey=1
var h3N=_mz(z,'scroll-view',['scrollX',-1,'class',1],[],e,s,gg)
_(c2N,h3N)
}
c2N.wxXCkey=1
c2N.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/product/com/nav.wxml'] = [$gwx29_XC_64, './zhenguo/pages/product/com/nav.wxml'];else __wxAppCode__['zhenguo/pages/product/com/nav.wxml'] = $gwx29_XC_64( './zhenguo/pages/product/com/nav.wxml' );
	;__wxRoute = "zhenguo/pages/product/com/nav";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/product/com/nav.js";define("zhenguo/pages/product/com/nav.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=require("../../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,e=require("../../../npm/@mtfe/weapp-privacy-api/index.js").default;require("../../../npm/core/utils.js");var i=(0,((t=require("../../../npm/helpers/get-app/index.js"))&&t.__esModule?t:{default:t}).default)(),n=!1;a({options:{addGlobalClass:!0},properties:{mode:String},data:{isShowNav:!1,currentIndex:0,positionMap:{},navList:[],heightMap:{}},lifetimes:{attached:function(){var t=this;setTimeout((function(){return t._getAllAnchorInfo()}),1e3),this.setData({statusHeight:i.globalData&&i.globalData.statusHeight,navHeight:i.globalData&&i.globalData.navHeight})}},methods:{bindClickNav:function(t){var a=t.target.dataset,i=a.index,o=a.selectorId;this.setData({currentIndex:i}),void 0!==this.data.positionMap[o]?(e.pageScrollTo({scrollTop:this.data.positionMap[o]}),n=!0,setTimeout((function(){n=!1}),1e3)):this._getAllAnchorPositionAndScroll(o)},_getAllAnchorInfo:function(){var t=this;e.createSelectorQuery().selectAll(".nav-target").fields({dataset:!0},(function(a){t.setData({navList:a.map((function(t){return t.dataset})).filter((function(t){return!!t.selectorId}))}),t._getAllAnchorPositionAndScroll()})).exec()},_getAllAnchorPositionAndScroll:function(t){var a=this,i=this.data.positionMap,n=this.data.heightMap;e.createSelectorQuery().selectAll(".nav-target").boundingClientRect((function(o){if(o&&0!==o.length){var s=0;o.forEach((function(t){var a=t.id,e=t.dataset.selectorId,o=t.height;e&&(i[e]=s-130),s+=o,"changed"===a&&(n[a]=o)})),t&&e.pageScrollTo({scrollTop:a.data.positionMap[t]})}})).exec()},updateNavInfo:function(){this._getAllAnchorInfo()},watchScroll:function(t){var a=t.scrollTop;if(a<275?this.data.isShowNav&&this.setData({isShowNav:!1}):!this.data.isShowNav&&this.setData({isShowNav:!0}),!n)for(var e=this.data.navList.length-1,i=0;i<=e;i++){var o=this.data.navList[i],s=0===i?i:i-1;if(this.data.positionMap[o.selectorId]>a){this.data.currentIndex!==s&&this.setData({currentIndex:s});break}i===e&&this.data.currentIndex!==e&&this.setData({currentIndex:e})}}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/pages/product/com/nav.js'});require("zhenguo/pages/product/com/nav.js");