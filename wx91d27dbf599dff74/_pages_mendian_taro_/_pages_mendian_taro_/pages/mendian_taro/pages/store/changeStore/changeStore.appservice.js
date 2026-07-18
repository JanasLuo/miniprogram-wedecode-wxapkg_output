$gwx23_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_40 || [];
function gz$gwx23_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_40_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_40=true;
var x=['./pages/mendian_taro/pages/store/changeStore/changeStore.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_40_1()
var cDQ=e_[x[0]].i
var hEQ=_v()
_(r,hEQ)
if(_oz(z,0,e,s,gg)){hEQ.wxVkey=1
var cGQ=_n('view')
_rz(z,cGQ,'class',1,e,s,gg)
var oHQ=_v()
_(cGQ,oHQ)
if(_oz(z,2,e,s,gg)){oHQ.wxVkey=1
var aJQ=_mz(z,'location',['bind:updateAddressHandler',3,'defaultText',1,'position',2,'showAll',3,'theme',4],[],e,s,gg)
_(oHQ,aJQ)
}
else{oHQ.wxVkey=2
var tKQ=_v()
_(oHQ,tKQ)
if(_oz(z,8,e,s,gg)){tKQ.wxVkey=1
}
tKQ.wxXCkey=1
}
var eLQ=_n('view')
_rz(z,eLQ,'class',9,e,s,gg)
var bMQ=_v()
_(eLQ,bMQ)
if(_oz(z,10,e,s,gg)){bMQ.wxVkey=1
}
var oNQ=_v()
_(eLQ,oNQ)
var xOQ=function(fQQ,oPQ,cRQ,gg){
var oTQ=_mz(z,'view',['bindtap',13,'class',1,'data-storeId',2],[],fQQ,oPQ,gg)
var cUQ=_n('view')
_rz(z,cUQ,'class',16,fQQ,oPQ,gg)
var oVQ=_v()
_(cUQ,oVQ)
if(_oz(z,17,fQQ,oPQ,gg)){oVQ.wxVkey=1
}
var lWQ=_v()
_(cUQ,lWQ)
if(_oz(z,18,fQQ,oPQ,gg)){lWQ.wxVkey=1
}
oVQ.wxXCkey=1
lWQ.wxXCkey=1
_(oTQ,cUQ)
_(cRQ,oTQ)
return cRQ
}
oNQ.wxXCkey=2
_2z(z,11,xOQ,e,s,gg,oNQ,'item','index','index')
bMQ.wxXCkey=1
_(cGQ,eLQ)
var lIQ=_v()
_(cGQ,lIQ)
if(_oz(z,19,e,s,gg)){lIQ.wxVkey=1
var aXQ=_v()
_(lIQ,aXQ)
var tYQ=function(b1Q,eZQ,o2Q,gg){
var f5Q=_mz(z,'view',['bindtap',22,'class',1,'data-storeId',2],[],b1Q,eZQ,gg)
var c6Q=_v()
_(f5Q,c6Q)
if(_oz(z,25,b1Q,eZQ,gg)){c6Q.wxVkey=1
}
c6Q.wxXCkey=1
_(o2Q,f5Q)
var o4Q=_v()
_(o2Q,o4Q)
if(_oz(z,26,b1Q,eZQ,gg)){o4Q.wxVkey=1
}
o4Q.wxXCkey=1
return o2Q
}
aXQ.wxXCkey=2
_2z(z,20,tYQ,e,s,gg,aXQ,'item','index','index')
}
else{lIQ.wxVkey=2
}
oHQ.wxXCkey=1
oHQ.wxXCkey=3
lIQ.wxXCkey=1
_(hEQ,cGQ)
}
var oFQ=_v()
_(r,oFQ)
if(_oz(z,27,e,s,gg)){oFQ.wxVkey=1
var h7Q=_mz(z,'storeTip',['bindevent',28,'showInformation',1],[],e,s,gg)
_(oFQ,h7Q)
}
_ai(cDQ,x[1],e_,x[0],68,2)
var o8Q=_v()
_(r,o8Q)
var c9Q=_oz(z,31,e,s,gg)
var o0Q=_gd(x[0],c9Q,e_,d_)
if(o0Q){
var lAR=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
o8Q.wxXCkey=3
o0Q(lAR,lAR,o8Q,gg)
gg.f=cur_globalf
}
else _w(c9Q,x[0],69,14)
hEQ.wxXCkey=1
hEQ.wxXCkey=3
oFQ.wxXCkey=1
oFQ.wxXCkey=3
cDQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/pages/store/changeStore/changeStore.wxml'] = [$gwx23_XC_40, './pages/mendian_taro/pages/store/changeStore/changeStore.wxml'];else __wxAppCode__['pages/mendian_taro/pages/store/changeStore/changeStore.wxml'] = $gwx23_XC_40( './pages/mendian_taro/pages/store/changeStore/changeStore.wxml' );
	;__wxRoute = "pages/mendian_taro/pages/store/changeStore/changeStore";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/pages/store/changeStore/changeStore.js";define("pages/mendian_taro/pages/store/changeStore/changeStore.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/page"),t=require("../../../model/basedata"),a=require("../../../store/index"),r=require("../../../utils/biz");new e.JDPage((0,a.bindStore)(a.shopPage)({data:{addressText:"",isShowError:!1,noStoreIdTip:"",locationActive:!1,homeUrl:"/pages/mendian_taro/pages/index/index"},serverData:["shopList"],actions:["getShopList","getData"],mutations:["updateData"],onLoad:function(e){var a=this;r.bizHelper.pageViewReport(r.bizHelper.pageIds.changeStore),(0,t.extendQuery)(e);var o=(0,t.getGlobalData)().addressText;this.setData({addressText:o,noStoreIdTip:e&&e.locationActive?"，切换地址试试":"",locationActive:!(!e||!e.locationActive)}),(0,t.waitForDataInit)().then(function(){a.loadShopList()})},loadShopList:function(){var e=(0,t.getGlobalData)(),a=e.venderId,r=e.storeId,o=e.locationId,d=e.appId,i=e.orderLng,n=e.orderLat;this.getShopList(this,{venderId:a,storeId:r,locationId:o,appId:d,orderLng:i,orderLat:n})},goStoreHome:function(e){var a=e.currentTarget.dataset.storeid;a!==(0,t.getGlobalData)().storeId&&((0,t.setGlobalData)({storeId:a}),(0,t.markSwitchStore)());var r=getCurrentPages(),o=r.length;o>1&&this.data.homeUrl.includes(r[o-2].route)?wx.navigateBack({delta:1}):this.$goto(this.data.homeUrl,{storeId:a,venderId:(0,t.getGlobalData)("venderId")},"redirectTo")},updateAddressHandler:function(){var e=this,a=(0,t.getGlobalData)(),r={venderId:a.venderId,storeId:a.storeId,locationId:a.locationId,appId:a.appId,orderLng:a.orderLng,orderLat:a.orderLat};e.getShopList(e,r)},onShareAppMessage:function(){return(0,t.getShareInfo)()},refresh:function(){this.loadShopList()}}));
},{isPage:true,isComponent:true,currentFile:'pages/mendian_taro/pages/store/changeStore/changeStore.js'});require("pages/mendian_taro/pages/store/changeStore/changeStore.js");