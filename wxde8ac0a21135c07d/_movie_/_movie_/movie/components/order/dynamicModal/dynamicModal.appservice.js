$gwx15_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_1 || [];
function gz$gwx15_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'notify']])
Z([3,'handleClose'])
Z([3,'dynamic-modal'])
Z([3,'doNothing'])
Z([3,'dynamic-modal-container'])
Z([[6],[[7],[3,'notify']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_1=true;
var x=['./movie/components/order/dynamicModal/dynamicModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_1_1()
var oTC=_v()
_(r,oTC)
if(_oz(z,0,e,s,gg)){oTC.wxVkey=1
var cUC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oVC=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var lWC=_n('richTag')
_rz(z,lWC,'content',5,e,s,gg)
_(oVC,lWC)
_(cUC,oVC)
_(oTC,cUC)
}
oTC.wxXCkey=1
oTC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/components/order/dynamicModal/dynamicModal.wxml'] = [$gwx15_XC_1, './movie/components/order/dynamicModal/dynamicModal.wxml'];else __wxAppCode__['movie/components/order/dynamicModal/dynamicModal.wxml'] = $gwx15_XC_1( './movie/components/order/dynamicModal/dynamicModal.wxml' );
	;__wxRoute = "movie/components/order/dynamicModal/dynamicModal";__wxRouteBegin = true;__wxAppCurrentFile__="movie/components/order/dynamicModal/dynamicModal.js";define("movie/components/order/dynamicModal/dynamicModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../scripts/global.js"),i=require("../../../scripts/stats2.js"),s={};Component({properties:{notify:Object,mvBid:String,clickBid:String},methods:{doNothing:function(){},handleClose:function(){this.triggerEvent("close")},handleBtnClick:function(){this.data.notify.jumpUrl&&t.goto(this.data.notify.jumpUrl),this.triggerEvent("close"),this.data.clickBid&&s.stats&&s.stats(this.data.clickBid)}},observers:{notify:function(t){t&&this.data.mvBid&&s.stats&&s.stats("view",this.data.mvBid)}},attached:function(){i({channel:"movie",appnm:"group_wxapp",noPending:!0,uid:function(){return t.$user.userId}})(s)},detached:function(){s.stats=null}});
},{isPage:false,isComponent:true,currentFile:'movie/components/order/dynamicModal/dynamicModal.js'});require("movie/components/order/dynamicModal/dynamicModal.js");