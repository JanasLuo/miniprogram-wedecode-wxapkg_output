$gwx62_XC_107=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_107 || [];
function gz$gwx62_XC_107_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_107_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_107_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_107_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'searchBar'])
Z([a,[3,'searchBox '],[[2,'?:'],[[7],[3,'isHideBar']],[1,'hideSearchBox'],[1,'showSearchBox']]])
Z([3,'changeCity'])
Z([3,'cityBox'])
Z([a,[3,'cityBox-dot'],[[2,'?:'],[[7],[3,'showCityListView']],[1,' show'],[1,'']]])
Z([3,'scaleToFill'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/pull-down-19-8-22.e35432.png'])
Z([3,'searchPic'])
Z(z[5])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/search-19-8-21.c6bd5a.png'])
Z([[2,'!=='],[[7],[3,'page']],[1,'selfLifting']])
Z([[2,'!'],[[7],[3,'showSearchList']]])
Z([[2,'!='],[[7],[3,'fromTo']],[1,'定位失败']])
Z([3,'loc-img'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/submit_location.6a84ce.png'])
Z([3,'clickMyLoc'])
Z([a,[3,'fromTo self lineDot '],[[2,'?:'],[[7],[3,'isHideBar']],[1,'fromTop'],[1,'']]])
Z(z[13])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_107_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_107_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_107=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_107=true;
var x=['./maicai-sub-1/subPackages/subPackages/location/components/searchBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_107_1()
var cWUB=_n('view')
_rz(z,cWUB,'class',0,e,s,gg)
var lYUB=_n('view')
_rz(z,lYUB,'class',1,e,s,gg)
var aZUB=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var t1UB=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(aZUB,t1UB)
_(lYUB,aZUB)
var e2UB=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(lYUB,e2UB)
_(cWUB,lYUB)
var oXUB=_v()
_(cWUB,oXUB)
if(_oz(z,10,e,s,gg)){oXUB.wxVkey=1
}
else if(_oz(z,11,e,s,gg)){oXUB.wxVkey=2
var b3UB=_v()
_(oXUB,b3UB)
if(_oz(z,12,e,s,gg)){b3UB.wxVkey=1
var o4UB=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(b3UB,o4UB)
}
b3UB.wxXCkey=1
b3UB.wxXCkey=3
}
else{oXUB.wxVkey=3
var x5UB=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var o6UB=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(x5UB,o6UB)
_(oXUB,x5UB)
}
oXUB.wxXCkey=1
oXUB.wxXCkey=3
oXUB.wxXCkey=3
_(r,cWUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_107";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_107();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai-sub-1/subPackages/subPackages/location/components/searchBar/index.wxml'] = [$gwx62_XC_107, './maicai-sub-1/subPackages/subPackages/location/components/searchBar/index.wxml'];else __wxAppCode__['maicai-sub-1/subPackages/subPackages/location/components/searchBar/index.wxml'] = $gwx62_XC_107( './maicai-sub-1/subPackages/subPackages/location/components/searchBar/index.wxml' );
	;__wxRoute = "maicai-sub-1/subPackages/subPackages/location/components/searchBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai-sub-1/subPackages/subPackages/location/components/searchBar/index.js";define("maicai-sub-1/subPackages/subPackages/location/components/searchBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../maicai/mt-app-adaptor").getApp,e=require("../../../../../../maicai/npm/@babel/runtime/helpers/interopRequireWildcard").default,i=(0,require("../../../../../../maicai/npm/@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../../../maicai/npm/@babel/runtime/helpers/extends")),a=require("../../../../../../maicai/utils/subPackages/subPackage-util"),s=e(require("../../services/index.js")),r=require("../../../../../../maicai/utils/component"),c=t();r({properties:{fromTo:{type:String,value:"",observer:function(t){this.setData({fromTo:t})}},cityAddress:{type:Object,value:{},observer:function(t,e){this.setData({showCityListView:!1}),t&&t.cityName&&(this.setData({cityAddress:t}),e.cityId!==t.cityId&&this.search(this.data.keyword))}},focusin:{type:Boolean,value:!1},page:{type:String,value:""},showSearchList:{type:Boolean,value:"",observer:function(t){"selfLifting"===this.data.page&&!1===t&&this.setData({keyword:this.data.lastSearch})}},currentAddress:{type:Object,value:{address:"定位中…"}},lastSearch:{type:String,value:"",observer:function(t){this.setData({keyword:t})}},isHideBar:{type:Boolean,value:!1}},data:{keyword:"",dataList:[],showCityListView:!1},attached:function(){},methods:{bindKeyFocus:function(){this.triggerEvent("setSearchList",{show:!0}),this.setData({focusin:!0,showCityListView:!1}),"selfLifting"===this.data.page?(this.data.keyword&&this.search(this.data.keyword),c.$lxLog.mc("b_chaoshi_ktkz1z1e_mc")):c.$lxLog.mc("b_chaoshi_dtbheatd_mc")},bindKeyBlur:function(){"selfLifting"!==this.data.page&&(this.setData({focusin:!1}),0===this.data.keyword.length&&this.triggerEvent("setSearchList",{show:!1}))},confirm:function(t){this.search(t.detail.value)},bindKeyInput:function(t){var e=this;clearTimeout(this.timer),this.setData({keyword:t.detail.value}),this.timer=setTimeout((function(){e.search(t.detail.value)}),500)},cancelSearch:function(){this.triggerEvent("setSearchList",{show:!1,showCityListView:!1,dataList:[]}),this.setData({focusin:!1,keyword:"selfLifting"===this.data.page?this.data.lastSearch:""})},search:function(t){var e=this,r=(t||"").trim();if(0===r.length)this.triggerEvent("setSearchList",{dataList:[]}),this.setData({dataList:[]});else{var n=this.data.cityAddress,o=n.cityId,h=n.cityName;s.getAddressByKeyword({cityId:o,cityName:h},r).then((function(t){var s=t.addressList||[];0===s.length&&(s=[{type:"emptyList"}]),"emptyList"!==s[0].type&&(s=s.map((function(t){return(0,i.default)({},t,{lightTxt:(0,a.parseSugText)(t.name,r)})}))),e.setData({dataList:s}),e.triggerEvent("setSearchList",{dataList:s})})).catch((function(t){console.error(t),c.page().toast(t.message||"服务繁忙！")}))}},changeCity:function(){var t=this;setTimeout((function(){"selfLifting"===t.data.page?c.$lxLog.mc("b_chaoshi_f3brnw6n_mc"):c.$lxLog.mc("b_6d15mqik"),t.setData({showCityListView:!t.data.showCityListView}),t.triggerEvent("showCityList",{showCityListView:t.data.showCityListView})}),this.data.focusin?200:0)},clickMyLoc:function(){c.$lxLog.mc("b_chaoshi_84rs4n4b_mc"),"定位中…"===this.data.currentAddress.address?c.page().toast("正在定位中，请稍后重试"):"定位失败"===this.data.currentAddress.address?c.page().toast("定位失败，请手动搜索"):this.triggerEvent("setSearchLoc")}}});
},{isPage:false,isComponent:true,currentFile:'maicai-sub-1/subPackages/subPackages/location/components/searchBar/index.js'});require("maicai-sub-1/subPackages/subPackages/location/components/searchBar/index.js");