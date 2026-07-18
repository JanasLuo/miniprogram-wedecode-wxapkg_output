$gwx98_XC_87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx98_XC_87 || [];
function gz$gwx98_XC_87_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx98_XC_87_1)return __WXML_GLOBAL__.ops_cached.$gwx98_XC_87_1
__WXML_GLOBAL__.ops_cached.$gwx98_XC_87_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-155']])
Z([3,'_e0'])
Z([3,'_e2'])
Z([3,'__rax-view'])
Z([a,z[1][1],[3,'-156']])
Z([3,'closeBtn'])
Z([3,'lazy'])
Z([[7],[3,'_d0']])
})(__WXML_GLOBAL__.ops_cached.$gwx98_XC_87_1);return __WXML_GLOBAL__.ops_cached.$gwx98_XC_87_1
}
__WXML_GLOBAL__.ops_set.$gwx98_XC_87=z;
__WXML_GLOBAL__.ops_init.$gwx98_XC_87=true;
var x=['./ugc/pages/meituan/max/travel-detail/components/Journey/Header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx98_XC_87_1()
var hMP=_v()
_(r,hMP)
if(_oz(z,0,e,s,gg)){hMP.wxVkey=1
var oNP=_mz(z,'_max_mbc-sensor',['__tagId',1,'onAppear',1],[],e,s,gg)
var cOP=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var oPP=_mz(z,'c-23d0c3',['__tagId',5,'className',1,'loading',2,'source',3],[],e,s,gg)
_(cOP,oPP)
_(oNP,cOP)
_(hMP,oNP)
}
hMP.wxXCkey=1
hMP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx98_XC_87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx98_XC_87();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ugc/pages/meituan/max/travel-detail/components/Journey/Header/index.wxml'] = [$gwx98_XC_87, './ugc/pages/meituan/max/travel-detail/components/Journey/Header/index.wxml'];else __wxAppCode__['ugc/pages/meituan/max/travel-detail/components/Journey/Header/index.wxml'] = $gwx98_XC_87( './ugc/pages/meituan/max/travel-detail/components/Journey/Header/index.wxml' );
	;__wxRoute = "ugc/pages/meituan/max/travel-detail/components/Journey/Header/index";__wxRouteBegin = true;__wxAppCurrentFile__="ugc/pages/meituan/max/travel-detail/components/Journey/Header/index.js";define("ugc/pages/meituan/max/travel-detail/components/Journey/Header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/_babel/runtime_7.21.0/helpers/interopRequireDefault.js"),t=require("../../../../npm/@max/jsx2mp-runtime_1.0.11"),a=e(require("../../../utils/TrackHelper"));Component((0,t.createComponent)((function(e){var n=this,i=(0,t.useCallback)((function(){var t,n,i=e.articleId||"-999",r=null!==(n=null===(t=e.tabs[0])||void 0===t?void 0:t.name)&&void 0!==n?n:"攻略目录";a.default.getInstance().lxMVTrack({bid:"b_hotel_27gto117_mv",param:{content_id:i,tab_title:r},uploadOnce:!1,onceKey:i+r})}),[e.articleId,e.tabs.length]);this._updateChildProps("155",{onAppear:i}),this._updateChildProps("156",{loading:"lazy",className:"closeBtn",source:{uri:"https://p0.meituan.net/travelcube/de93b48cebfcfe8c36446cf49152bde0250.png"}}),this._updateData({_d0:{uri:"https://p0.meituan.net/travelcube/de93b48cebfcfe8c36446cf49152bde0250.png"},_d1:e.tabs.map((function(t,a){var i=n._getUniqueKey?n._getUniqueKey("index12",a,a):a;return{tab:t,index12:a,_d0:a<1?"":"rightTabBg",_d1:e.activeIndex===a?"tabSelectedText":"tabUnSelectedText",_d2:t.name,__loopKey_:i}})),_d2:e}),this._updateMethods({_e0:i,_e1:e.onTabClick,_e2:e.onClose}),this._clearKeyCache&&this._clearKeyCache()}),{events:["_e0","_e1","_e2"]}));
},{isPage:false,isComponent:true,currentFile:'ugc/pages/meituan/max/travel-detail/components/Journey/Header/index.js'});require("ugc/pages/meituan/max/travel-detail/components/Journey/Header/index.js");