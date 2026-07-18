$gwx45_XC_138=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_138 || [];
function gz$gwx45_XC_138_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_138_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_138_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_138_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toShopCartPage'])
Z([a,[3,'shop-icon '],[[2,'?:'],[[2,'&&'],[[7],[3,'autoDisplay']],[[2,'!'],[[7],[3,'cartSkuNum']]]],[1,'icon-hidden'],[1,'']]])
Z([3,'cart-icon'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'customStyle']],[[6],[[7],[3,'customStyle']],[3,'bottom']]],[[2,'+'],[1,'bottom:'],[[6],[[7],[3,'customStyle']],[3,'bottom']]],[1,'']])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/mpe/503c9ceda2ce3b543f265f1ecd79a41a4988.png'])
Z([[2,'>'],[[7],[3,'cartSkuNum']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_138_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_138_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_138=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_138=true;
var x=['./youxuan-sub-2/b693.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_138_1()
var cBRB=_mz(z,'view',['bindtap',0,'class',1,'id',1,'style',2],[],e,s,gg)
var oDRB=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(cBRB,oDRB)
var hCRB=_v()
_(cBRB,hCRB)
if(_oz(z,6,e,s,gg)){hCRB.wxVkey=1
}
hCRB.wxXCkey=1
_(r,cBRB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_138";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_138();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/b693.wxml'] = [$gwx45_XC_138, './youxuan-sub-2/b693.wxml'];else __wxAppCode__['youxuan-sub-2/b693.wxml'] = $gwx45_XC_138( './youxuan-sub-2/b693.wxml' );
	;__wxRoute = "youxuan-sub-2/b693";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/b693.js";define("youxuan-sub-2/b693.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,a=require("./_api.js").qw.Component,e=t().yx_req("./1838.js")(t().yx_req("./8e21.js")),i=t().yx_req("./b8a1.js")(a),r=t(),s=r.$event,u=r.$cart,o=r.$lxLog,h=s.CONTANTS,n=h.UPDATE_POIINFO_FINISH,c=h.CARTTOTALNUM_CHANGE;i({properties:{cartSkuNum:{type:Number,value:0},bid:{type:String},customParams:{type:Object,value:{}},lxParams:{type:Object,value:{}},customStyle:{type:Object,value:{}},options:{type:Object,value:{}},autoDisplay:{type:Boolean,value:!1}},attached:function(){this.changeCartSkuNumBindThis=this.changeCartSkuNum.bind(this),this.refreshCartByPoiBindThis=this.refreshCartByPoi.bind(this),s.on(c,this.changeCartSkuNumBindThis),s.on(n,this.refreshCartByPoiBindThis)},detached:function(){s.off(c,this.changeCartSkuNumBindThis),s.off(n,this.refreshCartByPoiBindThis)},ready:function(){var a,e;null!=(a=t())&&null!=(e=a.$poi)&&e.getPoiId()&&this.refreshCartByPoi()},methods:{refreshCartByPoi:function(){u.refreshCart()},changeCartSkuNum:function(t){this.setData({cartSkuNum:t.totalItemCounts})},toShopCartPage:function(){this.data.bid&&o.mc(this.data.bid,(0,e.default)({custom:(0,e.default)({corner_mark:this.data.cartSkuNum},this.data.customParams)},this.data.lxParams),this.data.options),u.goToCartLanding()}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/b693.js'});require("youxuan-sub-2/b693.js");