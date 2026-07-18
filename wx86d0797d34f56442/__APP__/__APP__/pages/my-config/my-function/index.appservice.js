$gwx_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_69 || [];
function gz$gwx_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'buttons']])
Z([3,'buttons'])
Z([3,'onJumpByLinkUrl'])
Z([3,'tools-server-item'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'cornerMark']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_69=true;
var x=['./pages/my-config/my-function/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_69_1()
var tKQ=_v()
_(r,tKQ)
var eLQ=function(oNQ,bMQ,xOQ,gg){
var fQQ=_v()
_(xOQ,fQQ)
if(_oz(z,1,oNQ,bMQ,gg)){fQQ.wxVkey=1
var cRQ=_mz(z,'view',['bindtap',2,'class',1,'data-item',2,'key',3],[],oNQ,bMQ,gg)
var hSQ=_v()
_(cRQ,hSQ)
if(_oz(z,6,oNQ,bMQ,gg)){hSQ.wxVkey=1
}
hSQ.wxXCkey=1
_(fQQ,cRQ)
}
fQQ.wxXCkey=1
return xOQ
}
tKQ.wxXCkey=2
_2z(z,0,eLQ,e,s,gg,tKQ,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my-config/my-function/index.wxml'] = [$gwx_XC_69, './pages/my-config/my-function/index.wxml'];else __wxAppCode__['pages/my-config/my-function/index.wxml'] = $gwx_XC_69( './pages/my-config/my-function/index.wxml' );
	;__wxRoute = "pages/my-config/my-function/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my-config/my-function/index.js";define("pages/my-config/my-function/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{},properties:{getUserInfoData:{type:Object,value:function(){return{}}},buttons:{type:Array,value:function(){return[]}},onJumpByLinkUrl:{type:String,value:""}},data:{},lifetimes:{attached:function(){console.log(this.data)}},methods:{onJumpByLinkUrl:function(t){var e=t.currentTarget.dataset.item;console.log(e),this.triggerEvent("onJumpByLinkUrl",e.linkUrlH5)}}});
},{isPage:false,isComponent:true,currentFile:'pages/my-config/my-function/index.js'});require("pages/my-config/my-function/index.js");