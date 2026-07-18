$gwx98_XC_149=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx98_XC_149 || [];
function gz$gwx98_XC_149_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx98_XC_149_1)return __WXML_GLOBAL__.ops_cached.$gwx98_XC_149_1
__WXML_GLOBAL__.ops_cached.$gwx98_XC_149_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-140']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d2']])
Z([3,'lazy'])
Z([3,'_e0'])
Z([[7],[3,'_d1']])
Z([[7],[3,'_s0']])
})(__WXML_GLOBAL__.ops_cached.$gwx98_XC_149_1);return __WXML_GLOBAL__.ops_cached.$gwx98_XC_149_1
}
__WXML_GLOBAL__.ops_set.$gwx98_XC_149=z;
__WXML_GLOBAL__.ops_init.$gwx98_XC_149=true;
var x=['./ugc/pages/meituan/max/travel-detail/components/avatar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx98_XC_149_1()
var aR4=_v()
_(r,aR4)
if(_oz(z,0,e,s,gg)){aR4.wxVkey=1
var tS4=_mz(z,'c-fc6ced',['__tagId',1,'class',1,'className',2,'fallbackSource',3,'loading',4,'onClick',5,'source',6,'styleSheet',7],[],e,s,gg)
_(aR4,tS4)
}
aR4.wxXCkey=1
aR4.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx98_XC_149";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx98_XC_149();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ugc/pages/meituan/max/travel-detail/components/avatar/index.wxml'] = [$gwx98_XC_149, './ugc/pages/meituan/max/travel-detail/components/avatar/index.wxml'];else __wxAppCode__['ugc/pages/meituan/max/travel-detail/components/avatar/index.wxml'] = $gwx98_XC_149( './ugc/pages/meituan/max/travel-detail/components/avatar/index.wxml' );
	;__wxRoute = "ugc/pages/meituan/max/travel-detail/components/avatar/index";__wxRouteBegin = true;__wxAppCurrentFile__="ugc/pages/meituan/max/travel-detail/components/avatar/index.js";define("ugc/pages/meituan/max/travel-detail/components/avatar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@max/jsx2mp-runtime_1.0.11"),i=require("../../constants/index"),a=require("../../utils/image/index"),t=require("../../../npm/_hfe/max-universal-unit-tool_1.3.2/lib/wechat-miniprogram/index");Component((0,e.createComponent)((function(r){var s=r.avatarUrl,n=r.className,o=void 0===n?"":n,d=r.style,l=void 0===d?{}:d,u=r.miniHostClassName,m=void 0===u?"":u,_=r.onClick,c=void 0===_?void 0:_,p=(0,e.useMemo)((function(){return{uri:(0,a.handleImage)(s,{width:(0,t.rpx2px)(66)})}}),[s]),h={uri:i.DEFAULT_USER_AVATAR_URL};this._updateChildProps("140",{loading:"lazy",className:o,source:p,fallbackSource:h,styleSheet:l,class:m,onClick:c}),this._updateData({_d0:o,_d1:p,_d2:h,_d3:m,_s0:(0,e.createStyle)(l)}),this._updateMethods({_e0:c})}),{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'ugc/pages/meituan/max/travel-detail/components/avatar/index.js'});require("ugc/pages/meituan/max/travel-detail/components/avatar/index.js");