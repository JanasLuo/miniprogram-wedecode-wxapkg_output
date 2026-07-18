$gwx78_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_11 || [];
function gz$gwx78_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'tipIsHidden']]],[[7],[3,'imgUrl']]])
Z([3,'aspectFit'])
Z([[7],[3,'imgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_11=true;
var x=['./ticket/components/business-relevant-components/safe-play-tip/safe-play-tip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_11_1()
var xUD=_v()
_(r,xUD)
if(_oz(z,0,e,s,gg)){xUD.wxVkey=1
var oVD=_mz(z,'image',['mode',1,'src',1],[],e,s,gg)
_(xUD,oVD)
}
xUD.wxXCkey=1
xUD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/business-relevant-components/safe-play-tip/safe-play-tip.wxml'] = [$gwx78_XC_11, './ticket/components/business-relevant-components/safe-play-tip/safe-play-tip.wxml'];else __wxAppCode__['ticket/components/business-relevant-components/safe-play-tip/safe-play-tip.wxml'] = $gwx78_XC_11( './ticket/components/business-relevant-components/safe-play-tip/safe-play-tip.wxml' );
	;__wxRoute = "ticket/components/business-relevant-components/safe-play-tip/safe-play-tip";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/business-relevant-components/safe-play-tip/safe-play-tip.js";define("ticket/components/business-relevant-components/safe-play-tip/safe-play-tip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../common/WXAPI"))&&t.__esModule?t:{default:t};Component({properties:{imgUrl:{type:String},key:{type:String}},data:{tipIsHidden:!0},lifetimes:{attached:function(){this.setTipsVisible()}},methods:{closeTips:function(){var t=this;e.default.setStorage({key:this.data.key,data:!0,success:function(){t.setTipsVisible()}})},setTipsVisible:function(){var t=this;e.default.getStorage({key:this.data.key,success:function(e){t.setData({tipIsHidden:e.data})},fail:function(){t.setData({tipIsHidden:!1})}})}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/business-relevant-components/safe-play-tip/safe-play-tip.js'});require("ticket/components/business-relevant-components/safe-play-tip/safe-play-tip.js");