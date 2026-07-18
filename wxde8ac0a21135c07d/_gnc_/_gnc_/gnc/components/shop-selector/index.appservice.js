$gwx11_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_19 || [];
function gz$gwx11_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shop-selector'])
Z([3,'handleTargetShopClick'])
Z([3,'shop-selector-entry border-bottom'])
Z([[6],[[7],[3,'targetShop']],[3,'name']])
Z([[6],[[7],[3,'targetShop']],[3,'branchName']])
Z([[2,'&&'],[[7],[3,'shopList']],[[2,'>'],[[6],[[7],[3,'shopList']],[3,'length']],[1,1]]])
Z([[7],[3,'shopList']])
Z([[7],[3,'index']])
Z([3,'handleTargetShopSelect'])
Z([3,'shop-item border-bottom'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'branchName']])
Z([[6],[[7],[3,'item']],[3,'addr']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_19=true;
var x=['./gnc/components/shop-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_19_1()
var x9D=_n('view')
_rz(z,x9D,'class',0,e,s,gg)
var o0D=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,3,e,s,gg)){fAE.wxVkey=1
var hCE=_v()
_(fAE,hCE)
if(_oz(z,4,e,s,gg)){hCE.wxVkey=1
}
hCE.wxXCkey=1
}
var cBE=_v()
_(o0D,cBE)
if(_oz(z,5,e,s,gg)){cBE.wxVkey=1
}
fAE.wxXCkey=1
cBE.wxXCkey=1
_(x9D,o0D)
var oDE=_v()
_(x9D,oDE)
var cEE=function(lGE,oFE,aHE,gg){
var eJE=_mz(z,'view',['bindtap',8,'class',1,'data-item',2],[],lGE,oFE,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,11,lGE,oFE,gg)){bKE.wxVkey=1
}
var oLE=_v()
_(eJE,oLE)
if(_oz(z,12,lGE,oFE,gg)){oLE.wxVkey=1
}
bKE.wxXCkey=1
oLE.wxXCkey=1
_(aHE,eJE)
return aHE
}
oDE.wxXCkey=2
_2z(z,6,cEE,e,s,gg,oDE,'item','index','{{index}}')
_(r,x9D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/components/shop-selector/index.wxml'] = [$gwx11_XC_19, './gnc/components/shop-selector/index.wxml'];else __wxAppCode__['gnc/components/shop-selector/index.wxml'] = $gwx11_XC_19( './gnc/components/shop-selector/index.wxml' );
	;__wxRoute = "gnc/components/shop-selector/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/components/shop-selector/index.js";define("gnc/components/shop-selector/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../wxs/api.js"),e=getApp();Component({properties:{targetShop:{type:Object},dealGroupId:{type:String}},data:{showShopSelector:!1,shopList:null,pageNo:0,pageSize:100},ready:function(){this.init()},methods:{init:function(){var t=this;e.getLocalCity().then((function(e){var a={dealgroupid:t.data.dealGroupId,onlycurrentshops:!1,sourceapp:4,cityid:e.id||0,start:t.data.pageNo,limit:t.data.pageSize,sort:"distance",lat:e.lat||0,lng:e.lng||0};t.fetchList(a)}))},fetchList:function(a){var i=this;t.getShopList(a).then((function(t){i.setData({shopList:t&&t.list||[]})})).catch((function(t){console.log(t,"e"),e.showErrTip("系统异常请重试")}))},handleTargetShopClick:function(){this.data.shopList&&this.data.shopList.length>1&&this.setData({showShopSelector:!0})},handleTargetShopSelect:function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("change",e),this.setData({showShopSelector:!1})}}});
},{isPage:false,isComponent:true,currentFile:'gnc/components/shop-selector/index.js'});require("gnc/components/shop-selector/index.js");