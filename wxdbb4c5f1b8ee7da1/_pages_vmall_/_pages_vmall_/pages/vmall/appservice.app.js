/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx22 || [];
function gz$gwx22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_1)return __WXML_GLOBAL__.ops_cached.$gwx22_1
__WXML_GLOBAL__.ops_cached.$gwx22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'orderItem'])
Z([3,'onTapDetail'])
Z([3,'order-item scroll-view-stats'])
Z([[7],[3,'bid_data']])
Z([[7],[3,'bid_val_lab']])
Z([[7],[3,'gotoDetail']])
Z([[7],[3,'orderId']])
Z([[7],[3,'mv_bid']])
Z([[7],[3,'vorderId']])
Z(z[4])
Z(z[8])
Z([[2,'!'],[[7],[3,'hideOrderHeader']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_1);return __WXML_GLOBAL__.ops_cached.$gwx22_1
}
__WXML_GLOBAL__.ops_set.$gwx22=z;
__WXML_GLOBAL__.ops_init.$gwx22=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/vmall/tpl/order-item.wxml'];d_[x[0]]={}
d_[x[0]]["orderItem"]=function(e,s,r,gg){
var z=gz$gwx22_1()
var b=x[0]+':orderItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/vmall/tpl/order-item.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-bid-data',2,'data-bid-val-lab',3,'data-goto-detail',4,'data-order-id',5,'data-view_bid',6,'data-view_key',7,'data-view_lab',8,'data-vorder-id',9],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/tpl/order-item.wxml'] = [$gwx22, './pages/vmall/tpl/order-item.wxml'];else __wxAppCode__['pages/vmall/tpl/order-item.wxml'] = $gwx22( './pages/vmall/tpl/order-item.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/vmall/tpl/order-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../scripts/tpl"),e=getApp();module.exports=t.extends({key:"orderItem",data:{},bindEvent:function(){this.page.onTapDetail=this.onTapDetail.bind(this),this.page.onErrorImage=this.onErrorImage},onTapDetail:function(t){var a=t.currentTarget.dataset,r=a.vorderId,i=a.gotoDetail,o=a.bidData,d=a.orderId,n=void 0===d?{}:d,s=a.bidValLab;o&&!s?this.page.stats(o):o&&s&&this.page.stats(o,s);var l=n.skuId,u=void 0===l?"":l,g=n.parentId,p=void 0===g?"":g,c=n.skuType,v=u;1==(void 0===c?"":c)&&(v=p);var I="";"gotoOrderDetail"===i?(I="/pages/vmall/vorder/order-detail?vorderId="+r,e.goto(I)):"gotoProductDetail"===i&&(I="/pages/vmall/product-detail?dealId="+v,e.goto(I))},onErrorImage:function(t){var e=this.data.faultImage,a=t.target.dataset.imageIndex.split("."),r=a[0],i=a.slice(-1)[0];a.slice(0,-1).reduce((function(t,e){return t[e]}),this.data)[i]=e,this.setData(function(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}({},r,this.data[r]))}})}();
},{isPage:false,isComponent:false,currentFile:'pages/vmall/tpl/order-item.js'});