$gwx14_XC_156=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_156 || [];
function gz$gwx14_XC_156_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_156_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_156_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_156_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTabPlayOrderList'])
Z([3,'secretroom-order-list-page'])
Z([3,'item'])
Z([[7],[3,'orders']])
Z([3,'orderId'])
Z([3,'onCountDownBegin'])
Z([3,'onCountDownEnd'])
Z([3,'onDelOrderSuccess'])
Z([[7],[3,'bizOrderTypes']])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_156_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_156_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_156=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_156=true;
var x=['./pages/showsubs/user/components/secretroom-order-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_156_1()
var tE0B=_mz(z,'view',['capture-bind:tap',0,'class',1],[],e,s,gg)
var eF0B=_v()
_(tE0B,eF0B)
var bG0B=function(xI0B,oH0B,oJ0B,gg){
var cL0B=_mz(z,'item',['bind:countDownBegin',5,'bind:countDownEnd',1,'bind:delOrderSuccess',2,'bizOrderTypes',3,'data-index',4,'data-item',5,'order',6],[],xI0B,oH0B,gg)
_(oJ0B,cL0B)
return oJ0B
}
eF0B.wxXCkey=4
_2z(z,3,bG0B,e,s,gg,eF0B,'item','index','orderId')
_(r,tE0B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_156";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_156();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/user/components/secretroom-order-list/index.wxml'] = [$gwx14_XC_156, './pages/showsubs/user/components/secretroom-order-list/index.wxml'];else __wxAppCode__['pages/showsubs/user/components/secretroom-order-list/index.wxml'] = $gwx14_XC_156( './pages/showsubs/user/components/secretroom-order-list/index.wxml' );
	;__wxRoute = "pages/showsubs/user/components/secretroom-order-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/user/components/secretroom-order-list/index.js";define("pages/showsubs/user/components/secretroom-order-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();Component({properties:{orders:{type:Object},bizOrderTypes:Object},data:{},attached:function(){},methods:{toOrderDetail:function(e){var n=e.currentTarget.dataset.item;t.goto(n.detailUrl)},onCountDownBegin:function(t){this.triggerEvent("countDownBegin",t.detail)},onCountDownEnd:function(t){this.triggerEvent("countDownEnd",t.detail)},onDelOrderSuccess:function(){this.triggerEvent("delOrderSuccess",{},{})},onTabPlayOrderList:function(e){var n=e.target.dataset.item,r=void 0===n?{}:n;t.emit("tapPlayOrderListEvent",{id:r.orderId})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/user/components/secretroom-order-list/index.js'});require("pages/showsubs/user/components/secretroom-order-list/index.js");