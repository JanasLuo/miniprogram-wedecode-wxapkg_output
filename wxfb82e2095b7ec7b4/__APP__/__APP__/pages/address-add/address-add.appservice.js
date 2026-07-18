$gwx_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_52 || [];
function gz$gwx_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'address-index'])
Z([1,false])
Z([3,'showPop'])
Z([3,'margin-left:16rpx;padding:0;background-color:#f8f8f8;font-size:24rpx;color:#00ff00;'])
Z([[7],[3,'showArea']])
Z([3,'请选择省市区县、乡镇等'])
Z([3,'color:#DADADA;'])
Z([3,'onChange'])
Z([3,'footer'])
Z([[7],[3,'switch']])
Z([[2,'=='],[[7],[3,'pageType']],[1,'edit']])
Z([3,'toast'])
Z([3,'popClose'])
Z([3,'height:820rpx;'])
Z([3,'bottom'])
Z([[7],[3,'popShow']])
Z([3,'popChange'])
Z([[7],[3,'columns']])
Z([3,'vanPicker'])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_52=true;
var x=['./pages/address-add/address-add.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_52_1()
var aBK=_n('view')
_rz(z,aBK,'class',0,e,s,gg)
var eDK=_mz(z,'van-field',['clickable',-1,'readonly',-1,'border',1,'catchtap',1,'customStyle',2,'value',3,'placeholder',4,'placeholderStyle',5],[],e,s,gg)
eDK.rawAttr={"model:value":"{{ showArea }}",};_(aBK,eDK)
var bEK=_mz(z,'i-switch',['bind:change',7,'slot',1,'value',2],[],e,s,gg)
_(aBK,bEK)
var tCK=_v()
_(aBK,tCK)
if(_oz(z,10,e,s,gg)){tCK.wxVkey=1
}
tCK.wxXCkey=1
_(r,aBK)
var oFK=_n('i-toast')
_rz(z,oFK,'id',11,e,s,gg)
_(r,oFK)
var xGK=_mz(z,'van-popup',['bind:close',12,'customStyle',1,'position',2,'show',3],[],e,s,gg)
var oHK=_mz(z,'van-picker',['bind:change',16,'columns',1,'id',2],[],e,s,gg)
_(xGK,oHK)
_(r,xGK)
var fIK=_n('van-toast')
_rz(z,fIK,'id',19,e,s,gg)
_(r,fIK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/address-add/address-add.wxml'] = [$gwx_XC_52, './pages/address-add/address-add.wxml'];else __wxAppCode__['pages/address-add/address-add.wxml'] = $gwx_XC_52( './pages/address-add/address-add.wxml' );
	;__wxRoute = "pages/address-add/address-add";__wxRouteBegin = true;__wxAppCurrentFile__="pages/address-add/address-add.js";define("pages/address-add/address-add.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../@babel/runtime/helpers/createForOfIteratorHelper"),s=(e=require("../../miniprogram_npm/@vant/weapp/toast/toast"))&&e.__esModule?e:{default:e};var a=require("../../utils/util.js"),n=require("../../utils/https.js"),i=(getApp(),require("../../dist/base/index").$Toast);Page({data:{popShow:!1,columns:[{values:[],className:"column1"},{values:[],className:"column2"},{values:[],className:"column3"}],showArea:"",region:["","",""],regionId:[],nameInput:"",phoneInput:"",addressInput:"",switch:!1,aid:"",pageType:""},onLoad:function(e){this.setData({pageType:e.type,aid:e.id}),e.id&&this.getList(e.id),this.getProvince()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},bindRegionChange:function(e){this.setData({region:e.detail.value,regionId:e.detail.code,showArea:this.unique(e.detail.value)})},setName:function(e){this.setData({nameInput:e.detail.value})},setPhone:function(e){this.setData({phoneInput:e.detail.value})},setAddress:function(e){this.setData({addressInput:e.detail.value})},unique:function(e){return Array.from(new Set(e)).join("")},onChange:function(e){var t=e.detail;this.setData({switch:t.value})},getList:function(e){var t=this,s=wx.getStorageSync("myLocationInfo");n.requestPost({url:a.pageInfo.BSurl+a.apiInfo.userAddressView,params:{accessToken:s.accessToken,id:e},message:"获取列表",hideModal:!0,success:function(e){t.setData({region:[e.useraddressvo.provinceName,e.useraddressvo.cityName,e.useraddressvo.districtName],regionId:[e.useraddressvo.provinceId,e.useraddressvo.cityId,e.useraddressvo.districtId],nameInput:e.useraddressvo.contactName,phoneInput:e.useraddressvo.contactPhone,addressInput:e.useraddressvo.address,switch:e.useraddressvo.defaultState}),t.setData({showArea:t.unique(t.data.region)})},fail:function(e){}})},editAddress:function(){if(this.data.showArea&&this.data.nameInput&&11==this.data.phoneInput.length&&this.data.addressInput){var e=null;e=this.data.switch?1:0;var t=wx.getStorageSync("myLocationInfo");n.requestPost({url:a.pageInfo.BSurl+a.apiInfo.userAddressUpdate,params:{accessToken:t.accessToken,id:this.data.aid,"userAddress.contactName":this.data.nameInput,"userAddress.contactPhone":this.data.phoneInput,"userAddress.province.id":this.data.regionId[0],"userAddress.city.id":this.data.regionId[1],"userAddress.district.id":this.data.regionId[2],"userAddress.address":this.data.addressInput,"userAddress.defaultState":e},message:"正在修改",hideModal:!0,success:function(e){i({content:"修改成功",type:"success"}),wx.navigateBack({delta:0})},fail:function(e){}})}else 11!=this.data.phoneInput.length?i({content:"请正确填写您的手机号码",type:"warning"}):i({content:"请将收获地址填写完整",type:"warning"})},saveAddress:function(){if(this.data.showArea&&this.data.nameInput&&11==this.data.phoneInput.length&&this.data.addressInput){var e=null;e=this.data.switch?1:0;var t=wx.getStorageSync("myLocationInfo");n.requestPost({url:a.pageInfo.BSurl+a.apiInfo.userAddressSave,params:{accessToken:t.accessToken,"userAddress.contactName":this.data.nameInput,"userAddress.contactPhone":this.data.phoneInput,"userAddress.province.id":this.data.regionId[0],"userAddress.city.id":this.data.regionId[1],"userAddress.district.id":this.data.regionId[2],"userAddress.address":this.data.addressInput,"userAddress.defaultState":e},message:"正在保存",hideModal:!0,success:function(e){i({content:"保存成功",type:"success"}),wx.navigateBack({delta:0})},fail:function(e){}})}else i({content:"请将收获地址填写完整",type:"warning"})},delete:function(){var e=this;wx.showModal({title:"温馨提示",content:"是否删除该地址",cancelText:"再想想",cancelColor:"#808080",confirmText:"删除",confirmColor:"#E6A082",success:function(t){t.confirm?e.deleteAddress():t.cancel}})},deleteAddress:function(){var e=wx.getStorageSync("myLocationInfo");n.requestPost({url:a.pageInfo.BSurl+a.apiInfo.userAddressDelete,params:{accessToken:e.accessToken,id:this.data.aid},message:"正在删除",hideModal:!0,success:function(e){wx.navigateBack({delta:0})},fail:function(e){}})},getProvince:function(){var e=this;n.requestPost({url:a.pageInfo.RenUrl+a.apiInfo.provinceList,params:{},message:"获取省",success:function(s){var a,n=[{text:"请选择",code:"0"}],i=t(s.data);try{for(i.s();!(a=i.n()).done;){var o=a.value;n.push({text:o.name,code:o.id})}}catch(e){i.e(e)}finally{i.f()}e.selectComponent("#vanPicker").setColumnValues(0,n)},fail:function(e){}})},getCityList:function(e){var s=this;n.requestPost({url:a.pageInfo.RenUrl+a.apiInfo.cityList,params:{"query.provinceId":e},message:"获取市",success:function(e){s.getDistrictList("0");var a,n=[{text:"请选择",code:"0"}],i=t(e.data);try{for(i.s();!(a=i.n()).done;){var o=a.value;n.push({text:o.name,code:o.id})}}catch(e){i.e(e)}finally{i.f()}s.selectComponent("#vanPicker").setColumnValues(1,n)},fail:function(e){}})},getDistrictList:function(e){var s=this;n.requestPost({url:a.pageInfo.RenUrl+a.apiInfo.districtList,params:{"query.cityId":e},message:"获取区",success:function(e){var a,n=[{text:"请选择",code:"0"}],i=t(e.data);try{for(i.s();!(a=i.n()).done;){var o=a.value;n.push({text:o.name,code:o.id})}}catch(e){i.e(e)}finally{i.f()}s.selectComponent("#vanPicker").setColumnValues(2,n)},fail:function(e){}})},popClose:function(){this.setData({popShow:!1})},showPop:function(){this.setData({popShow:!0})},popChange:function(e){var t=e.detail,s=(t.picker,t.value),a=t.index;0==a&&this.getCityList(s[0].code),1==a&&this.getDistrictList(s[1].code)},subAddress:function(){for(var e=this.selectComponent("#vanPicker").getValues(),t="",a=[],n=["请选择省","请选择市","请选择区"],i=0;i<e.length;i++){if(0==e[i].code)return void(0,s.default)(n[i]);t+=e[i].text,a.push(e[i].code)}this.setData({showArea:t,regionId:a,popShow:!1})}});
},{isPage:true,isComponent:true,currentFile:'pages/address-add/address-add.js'});require("pages/address-add/address-add.js");