$gwx23_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_41 || [];
function gz$gwx23_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'shopList']],[[2,'!'],[[7],[3,'isShowError']]]])
Z([3,'shopList'])
Z([[7],[3,'locationActive']])
Z([3,'updateAddressHandler'])
Z([[7],[3,'addressText']])
Z([3,'start'])
Z([1,true])
Z([3,'black'])
Z(z[4])
Z([3,'shop-list-box'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'shopList']],[3,'range']]],[[2,'<='],[[6],[[6],[[7],[3,'shopList']],[3,'range']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'shopList']],[3,'range']])
Z([3,'index'])
Z([3,'goStoreHome'])
Z([a,[3,'shop-list-item '],[[2,'&&'],[[2,'=='],[[2,'-'],[[6],[[6],[[7],[3,'shopList']],[3,'range']],[3,'length']],[1,1]],[[7],[3,'index']]],[1,'line']]])
Z([[6],[[7],[3,'item']],[3,'storeId']])
Z([3,'shop-info'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'current']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z([[2,'&&'],[[7],[3,'shopList']],[[2,'>'],[[6],[[6],[[7],[3,'shopList']],[3,'out']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'shopList']],[3,'out']])
Z(z[12])
Z(z[13])
Z([a,z[14][1],[[2,'&&'],[[2,'=='],[[2,'-'],[[6],[[6],[[7],[3,'shopList']],[3,'out']],[3,'length']],[1,1]],[[7],[3,'index']]],[1,'line']]])
Z(z[15])
Z(z[18])
Z([[2,'>'],[[6],[[6],[[7],[3,'shopList']],[3,'out']],[3,'length']],[1,0]])
Z([[7],[3,'isShowError']])
Z([3,'refresh'])
Z([3,'netless'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_41=true;
var x=['./pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_41_1()
var tCR=e_[x[0]].i
var eDR=_v()
_(r,eDR)
if(_oz(z,0,e,s,gg)){eDR.wxVkey=1
var oFR=_n('view')
_rz(z,oFR,'class',1,e,s,gg)
var xGR=_v()
_(oFR,xGR)
if(_oz(z,2,e,s,gg)){xGR.wxVkey=1
var fIR=_mz(z,'location',['bind:updateAddressHandler',3,'defaultText',1,'position',2,'showAll',3,'theme',4],[],e,s,gg)
_(xGR,fIR)
}
else{xGR.wxVkey=2
var cJR=_v()
_(xGR,cJR)
if(_oz(z,8,e,s,gg)){cJR.wxVkey=1
}
cJR.wxXCkey=1
}
var hKR=_n('view')
_rz(z,hKR,'class',9,e,s,gg)
var oLR=_v()
_(hKR,oLR)
if(_oz(z,10,e,s,gg)){oLR.wxVkey=1
}
var cMR=_v()
_(hKR,cMR)
var oNR=function(aPR,lOR,tQR,gg){
var bSR=_mz(z,'view',['bindtap',13,'class',1,'data-storeId',2],[],aPR,lOR,gg)
var oTR=_n('view')
_rz(z,oTR,'class',16,aPR,lOR,gg)
var xUR=_v()
_(oTR,xUR)
if(_oz(z,17,aPR,lOR,gg)){xUR.wxVkey=1
}
var oVR=_v()
_(oTR,oVR)
if(_oz(z,18,aPR,lOR,gg)){oVR.wxVkey=1
}
xUR.wxXCkey=1
oVR.wxXCkey=1
_(bSR,oTR)
_(tQR,bSR)
return tQR
}
cMR.wxXCkey=2
_2z(z,11,oNR,e,s,gg,cMR,'item','index','index')
oLR.wxXCkey=1
_(oFR,hKR)
var oHR=_v()
_(oFR,oHR)
if(_oz(z,19,e,s,gg)){oHR.wxVkey=1
var fWR=_v()
_(oHR,fWR)
var cXR=function(oZR,hYR,c1R,gg){
var a4R=_mz(z,'view',['bindtap',22,'class',1,'data-storeId',2],[],oZR,hYR,gg)
var t5R=_v()
_(a4R,t5R)
if(_oz(z,25,oZR,hYR,gg)){t5R.wxVkey=1
}
t5R.wxXCkey=1
_(c1R,a4R)
var l3R=_v()
_(c1R,l3R)
if(_oz(z,26,oZR,hYR,gg)){l3R.wxVkey=1
}
l3R.wxXCkey=1
return c1R
}
fWR.wxXCkey=2
_2z(z,20,cXR,e,s,gg,fWR,'item','index','index')
}
else{oHR.wxVkey=2
}
xGR.wxXCkey=1
xGR.wxXCkey=3
oHR.wxXCkey=1
_(eDR,oFR)
}
var bER=_v()
_(r,bER)
if(_oz(z,27,e,s,gg)){bER.wxVkey=1
var e6R=_mz(z,'storeTip',['bindevent',28,'showInformation',1],[],e,s,gg)
_(bER,e6R)
}
_ai(tCR,x[1],e_,x[0],69,2)
var b7R=_v()
_(r,b7R)
var o8R=_oz(z,31,e,s,gg)
var x9R=_gd(x[0],o8R,e_,d_)
if(x9R){
var o0R=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
b7R.wxXCkey=3
x9R(o0R,o0R,b7R,gg)
gg.f=cur_globalf
}
else _w(o8R,x[0],70,14)
eDR.wxXCkey=1
eDR.wxXCkey=3
bER.wxXCkey=1
bER.wxXCkey=3
tCR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml'] = [$gwx23_XC_41, './pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml'];else __wxAppCode__['pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml'] = $gwx23_XC_41( './pages/mendian_taro/pages/store/changeStoreNav/changeStore.wxml' );
	;__wxRoute = "pages/mendian_taro/pages/store/changeStoreNav/changeStore";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/pages/store/changeStoreNav/changeStore.js";define("pages/mendian_taro/pages/store/changeStoreNav/changeStore.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/page"),t=require("../../../model/basedata"),a=require("../../../store/index"),o=require("../../../utils/biz");new e.JDPage((0,a.bindStore)(a.shopPage)({data:{addressText:"",isShowError:!1,noStoreIdTip:"",locationActive:!1,homeUrl:"/pages/mendian_taro/pages/index/index"},serverData:["shopList"],actions:["getShopList","getData"],mutations:["updateData"],onLoad:function(e){var a=this;o.bizHelper.pageViewReport(o.bizHelper.pageIds.changeStoreNav,{pageQuery:e}),(0,t.extendQuery)(e);var r=(0,t.getGlobalData)().addressText,d=(0,t.getGlobalData)().systemInfo,s=d.statusBarHeight,i=d.system,n=(s=s||0)+(/ios/i.test(i)?44:48);this.setData({addressText:r,noStoreIdTip:e&&e.locationActive?"，切换地址试试":"",locationActive:!(!e||!e.locationActive),navHeight:n}),(0,t.waitForDataInit)().then(function(){a.loadShopList()})},loadShopList:function(){var e=(0,t.getGlobalData)(),a=e.venderId,o=e.storeId,r=e.locationId,d=e.appId,s=e.orderLng,i=e.orderLat;this.getShopList(this,{venderId:a,storeId:o,locationId:r,appId:d,orderLng:s,orderLat:i})},goStoreHome:function(e){var a=e.currentTarget.dataset.storeid;a!==(0,t.getGlobalData)().storeId&&((0,t.setGlobalData)({storeId:a}),"ios"===(0,t.getGlobalData)().systemInfo.platform&&(0,t.jumpInnerPage)());var o=getCurrentPages(),r=o.length;r>1&&this.data.homeUrl.includes(o[r-2].route)?wx.navigateBack({delta:1}):this.$goto(this.data.homeUrl,{storeId:a,venderId:(0,t.getGlobalData)("venderId")},"redirectTo")},updateAddressHandler:function(){var e=this,a=(0,t.getGlobalData)(),o={venderId:a.venderId,storeId:a.storeId,locationId:a.locationId,appId:a.appId,orderLng:a.orderLng,orderLat:a.orderLat};e.getShopList(e,o)},onShareAppMessage:function(){return(0,t.getShareInfo)()},refresh:function(){this.loadShopList()}}));
},{isPage:true,isComponent:true,currentFile:'pages/mendian_taro/pages/store/changeStoreNav/changeStore.js'});require("pages/mendian_taro/pages/store/changeStoreNav/changeStore.js");