$gwx_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_72 || [];
function gz$gwx_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'buttons']])
Z([3,'buttons'])
Z([3,'onJumpByLinkUrl'])
Z([3,'bot-item'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'mark']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_72=true;
var x=['./pages/my-config/my-order/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_72_1()
var o4Q=_v()
_(r,o4Q)
var f5Q=function(h7Q,c6Q,o8Q,gg){
var o0Q=_v()
_(o8Q,o0Q)
if(_oz(z,1,h7Q,c6Q,gg)){o0Q.wxVkey=1
var lAR=_mz(z,'view',['bindtap',2,'class',1,'data-item',2,'key',3],[],h7Q,c6Q,gg)
var aBR=_v()
_(lAR,aBR)
if(_oz(z,6,h7Q,c6Q,gg)){aBR.wxVkey=1
}
aBR.wxXCkey=1
_(o0Q,lAR)
}
o0Q.wxXCkey=1
return o8Q
}
o4Q.wxXCkey=2
_2z(z,0,f5Q,e,s,gg,o4Q,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my-config/my-order/index.wxml'] = [$gwx_XC_72, './pages/my-config/my-order/index.wxml'];else __wxAppCode__['pages/my-config/my-order/index.wxml'] = $gwx_XC_72( './pages/my-config/my-order/index.wxml' );
	;__wxRoute = "pages/my-config/my-order/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my-config/my-order/index.js";define("pages/my-config/my-order/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{},properties:{getUserInfoData:{type:Object,value:function(){return{}}},buttons:{type:Array,value:function(){return[]}},onJumpByLinkUrl:{type:String,value:""}},data:{},lifetimes:{attached:function(){console.log(this.data)}},methods:{onJumpByLinkUrl:function(t){var e=t.currentTarget.dataset.item;console.log(e),this.triggerEvent("onJumpByLinkUrl",e.linkUrlH5)}}});
},{isPage:false,isComponent:true,currentFile:'pages/my-config/my-order/index.js'});require("pages/my-config/my-order/index.js");