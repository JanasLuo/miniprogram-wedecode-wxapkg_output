$gwx30_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_0 || [];
function gz$gwx30_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTaroAddress']])
Z([[7],[3,'addressParams']])
Z([[7],[3,'showAddressLayerFlag']])
Z([a,[3,'layout '],[[2,'?:'],[[7],[3,'isDIYLayout']],[1,'diy_layout'],[1,'popup_layout']]])
Z([[2,'!'],[[7],[3,'isDIYLayout']]])
Z([[7],[3,'isShowAddrLayer']])
Z([3,'noscroll'])
Z([a,[3,'wrap address-layer '],[[2,'?:'],[[7],[3,'showAnim']],[1,'show'],[1,'']],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'mode']],[[6],[[7],[3,'ADDR_MODE']],[3,'DAO_JIA']]],[1,'daojia'],[1,'']]])
Z([a,[3,'body '],[[2,'?:'],[[6],[[7],[3,'addrReadOnly']],[3,'length']],[1,'bg_gray'],[1,'']]])
Z([[6],[[7],[3,'lbsInfo']],[3,'show']])
Z([3,'lbsAddrTap'])
Z([3,'left'])
Z([[6],[[7],[3,'lbsInfo']],[3,'tag']])
Z([[6],[[7],[3,'lbsInfo']],[3,'addressName']])
Z([[7],[3,'showDefLbsInfo']])
Z([[6],[[7],[3,'addrLayerList']],[3,'length']])
Z([[2,'&&'],[[7],[3,'hasShopParam']],[[6],[[7],[3,'addrReadOnly']],[3,'length']]])
Z([[6],[[7],[3,'addrReadOnly']],[3,'length']])
Z([[7],[3,'isShowAddrPicker']])
Z([a,[3,'wrap address-picker '],z[7][2]])
Z([[2,'&&'],[[7],[3,'showOverseaTabBar']],[[2,'!'],[[7],[3,'hasError']]]])
Z([[2,'!'],[[7],[3,'hasError']]])
Z(z[6])
Z([3,'body'])
Z([[7],[3,'scrollTop']])
Z([[7],[3,'hasError']])
Z([[2,'&&'],[[7],[3,'showHotCitiesFlag']],[[6],[[7],[3,'hotsotcities']],[3,'length']]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'allAreaBtnStartLevel']],[1,0]],[[2,'>='],[[2,'+'],[[7],[3,'activeLevel']],[1,1]],[[7],[3,'allAreaBtnStartLevel']]]])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_0=true;
var x=['./pages/common-components/address-layer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_0_1()
var cF=_v()
_(r,cF)
if(_oz(z,0,e,s,gg)){cF.wxVkey=1
var hG=_n('taro-address-layer')
_rz(z,hG,'props',1,e,s,gg)
_(cF,hG)
}
else{cF.wxVkey=2
var oH=_v()
_(cF,oH)
if(_oz(z,2,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',3,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,4,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,5,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'view',['catchtouchmove',6,'class',1],[],e,s,gg)
var tM=_mz(z,'scroll-view',['scrollY',-1,'class',8],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,9,e,s,gg)){eN.wxVkey=1
var xQ=_mz(z,'view',['catch:tap',10,'class',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,12,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,13,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(eN,xQ)
}
else if(_oz(z,14,e,s,gg)){eN.wxVkey=2
}
var bO=_v()
_(tM,bO)
if(_oz(z,15,e,s,gg)){bO.wxVkey=1
var cT=_v()
_(bO,cT)
if(_oz(z,16,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
}
var oP=_v()
_(tM,oP)
if(_oz(z,17,e,s,gg)){oP.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
_(aL,tM)
_(lK,aL)
}
else if(_oz(z,18,e,s,gg)){lK.wxVkey=2
var hU=_n('view')
_rz(z,hU,'class',19,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,20,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,21,e,s,gg)){cW.wxVkey=1
}
var lY=_mz(z,'scroll-view',['scrollY',-1,'catchtouchmove',22,'class',1,'scrollTop',2],[],e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,25,e,s,gg)){aZ.wxVkey=1
}
else{aZ.wxVkey=2
var t1=_v()
_(aZ,t1)
if(_oz(z,26,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,27,e,s,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
}
aZ.wxXCkey=1
_(hU,lY)
var oX=_v()
_(hU,oX)
if(_oz(z,28,e,s,gg)){oX.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
oX.wxXCkey=1
_(lK,hU)
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oH,cI)
}
oH.wxXCkey=1
}
cF.wxXCkey=1
cF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common-components/address-layer/index.wxml'] = [$gwx30_XC_0, './pages/common-components/address-layer/index.wxml'];else __wxAppCode__['pages/common-components/address-layer/index.wxml'] = $gwx30_XC_0( './pages/common-components/address-layer/index.wxml' );
	;__wxRoute = "pages/common-components/address-layer/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common-components/address-layer/index.js";define("pages/common-components/address-layer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(e[s]=r[s])}return e},t=require("../../../bases/component"),r=require("@base/cookie"),s=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../common/user_info")),a=require("./addr-layer"),o=require("./addr-picker"),i=require("./api"),d=require("../../../common/global_config");new t.JDComponent({behaviors:[a.addrLayer,o.addrPicker],options:{pureDataPattern:/^__/},properties:{mode:{type:Number,value:i.ADDR_MODE.NORMAL},title:{type:String,value:"配送至"},adid:String,areaid:String,longitude:Number,latitude:Number,addressList:{type:Array,value:[]},showAddressLayerFlag:{type:Boolean,value:!1,observer:"observeFlagChange"},isUpdateCookie:{type:Boolean,value:!0},filterProvinceIds:{type:Array,value:[]},allAreaBtnStartLevel:{type:Number,value:0},showOverseaTabBar:{type:Boolean,value:!1},isDIYLayout:{type:Boolean,value:!1},showBack:{type:Boolean,value:!1},showClose:{type:Boolean,value:!0},loadAddressList:{type:Boolean,value:!1},shopParams:Object,token:{type:String,value:""}},data:{ADDR_MODE:i.ADDR_MODE,isShowAddrLayer:!1,isShowAddrPicker:!1,showAnim:!1,addressParams:{},showTaroAddress:!1},methods:{observeFlagChange:function(e){this.properties.token?(this.dealParams(),this.setData({showTaroAddress:!0})):(this.setData({showTaroAddress:!1}),this.defaultInit(e))},complete:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(t.apiSave=0,!this.data.isUpdateCookie||!t.areaId||!t.areaName)return console.info("addr",t),this.triggerEvent("switchAddress",t),this.triggerEvent("switchaddress",t),void this.close();s.updateAddress(t);var a=(0,r.get)("wq_addr");(0,i.setAddr2Redis)(a).then(function(r){r&&(t.apiSave=1),console.info("addr",t),e.triggerEvent("switchAddress",t),e.triggerEvent("switchaddress",t),e.close()})},close:function(){this.setData({showAnim:!1,isShowAddrLayer:!1,isShowAddrPicker:!1}),this.resetAddrPicker(),this.resetAddrLayer(),this.triggerEvent("closeAddress",{hasChanged:this.hasAddrChanged}),this.triggerEvent("closeaddress",{hasChanged:this.hasAddrChanged}),this.hasAddrChanged=!1},onCloseTap:function(){this.hasAddrChanged=!1,this.close()},_getDataSet:function(t){return e({},t.currentTarget&&t.currentTarget.dataset,t.target&&t.target.dataset,t.detail,t)},showToast:function(e){wx.showToast&&wx.showToast({title:e,icon:"none",duration:2e3})},noscroll:function(){},defaultInit:function(e){if(e){var t=this.data,r=t.mode,s=t.addressList,a=t.areaid,o=t.loadAddressList;r==i.ADDR_MODE.DAO_JIA||o||s&&s.length?this.showAddrLayer(s):this.showAddrPicker(a)}else this.setData({isShowAddrLayer:!1,isShowAddrPicker:!1,showAnim:!1}),this.resetAddrPicker(),this.resetAddrLayer()},dealParams:function(){var e=this,t=this.properties,r=t.mode,s=t.title,a=t.adid,o=t.areaid,i=t.longitude,d=t.latitude,n=t.showAddressLayerFlag,l=t.filterProvinceIds,h=t.allAreaBtnStartLevel,u=t.showOverseaTabBar,c=t.isDIYLayout,v=t.showBack,g=t.showClose,p=t.loadAddressList,A=t.shopParams,f=void 0===A?{}:A,w=t.token,y=t.addressList,m={isOpened:n,title:s,isDIYLayout:c,showBack:v,showClose:g,mode:2==r?"2":p||y.length?"3":"1",token:w,addressId:a,longitude:i,latitude:d,shopParams:{venderId:f&&f.venderid,storeId:f&&f.shopid,storeType:f&&f.shoptype},areaid:o,filterProvinceIds:l,allAreaBtnStartLevel:h,showOverseaTabBar:u,position:"fixed",zIndex:1010,isDIYLayoutShowTitle:!0,addressList:y,onSelect:function(t){e.modifySuccess(t)},onClose:function(){console.log("Taro地址点击关闭"),e.triggerEvent("closeAddress")}};this.setData({addressParams:m})},pageCurrent:function(){var e=getCurrentPages();if(e.length>=1)return e[e.length-1].route},configSwitch:function(){var e=this;return(0,d.globalConfigGet)("address").then(function(t){var r=t&&t.grayscale||{},s=void 0;if(Object.keys(r).length){var a=Object.keys(r).some(function(t){return(s=r[t].split("|")).includes(e.pageCurrent())});return Promise.resolve(a)}return Promise.resolve(!1)}).catch(function(e){return Promise.reject(!1)})},adaptParams:function(t){var r=t.provinceId,s=t.cityId,a=t.countyId,o=t.townId,i=t.provinceName,d=void 0===i?"":i,n=t.cityName,l=void 0===n?"":n,h=t.countyName,u=void 0===h?"":h,c=t.townName,v=void 0===c?"":c,g=t.addressDetail,p=void 0===g?"":g,A=t.longitude,f=t.latitude,w=t.addressId,y=t.fullAddress,m=void 0===y?"":y,D=[d,l,u,v],P=""+D.join("")+p,L=[r,s,a,o].join("_"),b=D.join("_"),k=[A,f].join(",");return e({},t,{areaId:L,areaName:b,addressName:P||m,coordinate:","==k?"":k,adid:w})},modifySuccess:function(e){var t=this;this.setData({showTaroAddress:!1});var r=this.properties.isUpdateCookie,a=this.adaptParams(e);r&&s.updateAddress(a);var o=setTimeout(function(){console.log("Taro地址切换成功",e,a),t.triggerEvent("switchAddress",a),t.triggerEvent("closeAddress"),o&&clearTimeout(o)},40)}}});
},{isPage:false,isComponent:true,currentFile:'pages/common-components/address-layer/index.js'});require("pages/common-components/address-layer/index.js");