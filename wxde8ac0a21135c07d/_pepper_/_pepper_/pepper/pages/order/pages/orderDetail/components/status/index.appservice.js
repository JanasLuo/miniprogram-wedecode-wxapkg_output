$gwx46_XC_124=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_124 || [];
function gz$gwx46_XC_124_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_124_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_124_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_124_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-detail-status'])
Z([3,'status-icon'])
Z([[7],[3,'statusIcon']])
Z([[7],[3,'orderStatusRemind']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'orderStatus']],[1,1]],[[7],[3,'expireTime']]])
Z([3,'changeOrderStatus'])
Z([[7],[3,'expireTime']])
Z([1,true])
Z([[2,'==='],[[7],[3,'orderStatus']],[1,12]])
Z([3,'onGoRefundDetail'])
Z([3,'right'])
Z([3,'icon-arrow'])
Z([3,'https://p0.meituan.net/scarlett/9add76db3b82f82cd223e50559d8a8e4408.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_124_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_124_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_124=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_124=true;
var x=['./pepper/pages/order/pages/orderDetail/components/status/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_124_1()
var aJHC=_n('view')
_rz(z,aJHC,'class',0,e,s,gg)
var eLHC=_n('view')
var oNHC=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(eLHC,oNHC)
var bMHC=_v()
_(eLHC,bMHC)
if(_oz(z,3,e,s,gg)){bMHC.wxVkey=1
}
else if(_oz(z,4,e,s,gg)){bMHC.wxVkey=2
var xOHC=_mz(z,'countDown',['bind:onEnd',5,'expireTime',1,'isDetail',2],[],e,s,gg)
_(bMHC,xOHC)
}
else{bMHC.wxVkey=3
}
bMHC.wxXCkey=1
bMHC.wxXCkey=3
_(aJHC,eLHC)
var tKHC=_v()
_(aJHC,tKHC)
if(_oz(z,8,e,s,gg)){tKHC.wxVkey=1
var oPHC=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var fQHC=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(oPHC,fQHC)
_(tKHC,oPHC)
}
tKHC.wxXCkey=1
tKHC.wxXCkey=3
_(r,aJHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_124";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_124();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/order/pages/orderDetail/components/status/index.wxml'] = [$gwx46_XC_124, './pepper/pages/order/pages/orderDetail/components/status/index.wxml'];else __wxAppCode__['pepper/pages/order/pages/orderDetail/components/status/index.wxml'] = $gwx46_XC_124( './pepper/pages/order/pages/orderDetail/components/status/index.wxml' );
	;__wxRoute = "pepper/pages/order/pages/orderDetail/components/status/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/order/pages/orderDetail/components/status/index.js";define("pepper/pages/order/pages/orderDetail/components/status/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="https://p1.meituan.net/scarlett/faafdc66acf32c9d28e791568f3e3769867.png",e=[{status:[1,2,11,13],statusIcon:t},{status:[4,15],statusIcon:"https://p0.meituan.net/scarlett/5fb490f85e486159ad69fe7d0c406636863.png"},{status:[12],statusIcon:"https://p0.meituan.net/scarlett/b28f931098848a4c95f7cb8e442da401903.png"},{status:[14],statusIcon:"https://p0.meituan.net/scarlett/b72b864fa58706ea419fc2fd196826c91388.png"},{status:[3],statusIcon:"https://p0.meituan.net/scarlett/0121aa495de92d97c4da439f1b4349b8933.png"}];Component({properties:{expireTime:{type:Number,value:0},orderStatusTitle:{type:String,value:""},orderStatus:{type:Number,value:0,observer:function(t,e){t!==e&&this.initData()}},orderStatusRemind:{type:String,value:""},couponInfo:{type:Object,value:null}},data:{statusIcon:""},methods:{initData:function(){var t=this.properties,e=t.orderStatusTitle,a=t.orderStatus;this.setData({statusIcon:this.getStatusIconUrl(a)}),console.warn("orderStatusTitle===",e,a)},getStatusIconUrl:function(a){var n=t;return e.forEach((function(t){t.status.indexOf(a)>-1&&(n=t.statusIcon)})),n},changeOrderStatus:function(t){var e;this.triggerEvent("changeOrderStatus",{beyond:null===(e=null==t?void 0:t.detail)||void 0===e?void 0:e.beyond})},onGoRefundDetail:function(){this.triggerEvent("onGoRefundDetail")}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/order/pages/orderDetail/components/status/index.js'});require("pepper/pages/order/pages/orderDetail/components/status/index.js");