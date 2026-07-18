$gwx41_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_15 || [];
function gz$gwx41_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'item']],[3,'skuId']])
Z([[8],'trafficSource',[[7],[3,'trafficSource']]])
Z([3,'sku-list-item'])
Z([3,'gbc_grocery_exhibition_sku_card_row_normal_v2'])
Z([[7],[3,'lxScene']])
Z(z[1])
Z([[7],[3,'popupLxBidsCB']])
Z([[7],[3,'popupLxDataCB']])
Z([[7],[3,'item']])
Z(z[1])
Z([[7],[3,'index']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_15=true;
var x=['./youxuan-sub-5/1e9c.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_15_1()
var oFL=_v()
_(r,oFL)
if(_oz(z,0,e,s,gg)){oFL.wxVkey=1
var lGL=_mz(z,'hhdf',['addCartOptions',1,'class',1,'dyKey',2,'lxScene',3,'orderNowOptions',4,'popupLxBidsCB',5,'popupLxDataCB',6,'sku',7,'skuDetailJumpOptions',8,'skuIndex',9,'submitJumpOptions',10],[],e,s,gg)
_(oFL,lGL)
}
oFL.wxXCkey=1
oFL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-5/1e9c.wxml'] = [$gwx41_XC_15, './youxuan-sub-5/1e9c.wxml'];else __wxAppCode__['youxuan-sub-5/1e9c.wxml'] = $gwx41_XC_15( './youxuan-sub-5/1e9c.wxml' );
	;__wxRoute = "youxuan-sub-5/1e9c";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-5/1e9c.js";define("youxuan-sub-5/1e9c.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,t=require("./24f9.js"),u=require("./7bcf.js");e().yx_req("./b8a1.js")(r),(0,t.defineComponent)({properties:{item:{type:Object,value:{}},index:{type:Number},proxyProps:{type:Object,value:{},observer:function(e){e&&this.setData({trafficSource:e.trafficSource})}}},data:{popupLxDataCB:function(e,r){var t,u,i;return{index_id:"number"==typeof r?r:-999,sale_price:(null==(t=e.newSellPrice)?void 0:t.text)||(null==(u=e.promotionPrice)?void 0:u.text)||(null==(i=e.sellPrice)?void 0:i.text)||"-999",product_id:e.productId||"-999",sku_id:e.skuId}},lxScene:u.LX_SCENE,popupLxBidsCB:function(){return{skuView:"b_youxuan_cs76cc3l_mv",editAttrClick:"b_youxuan_jnnorvzu_mc",addCartClick:"b_youxuan_p48uu3yn_mc",remindClick:"b_youxuan_e7144n6n_mc"}}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-5/1e9c.js'});require("youxuan-sub-5/1e9c.js");