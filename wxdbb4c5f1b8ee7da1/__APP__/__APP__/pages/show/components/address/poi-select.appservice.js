$gwx_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_65 || [];
function gz$gwx_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'poi-component '],[[2,'?:'],[[7],[3,'hasMarginTop']],[1,'hasMarginTop'],[1,'']]])
Z([a,[3,'top:'],[[7],[3,'navigtaionHeight']],[3,'px']])
Z([[2,'&&'],[[7],[3,'keyWord']],[[2,'!='],[1,''],[[7],[3,'keyWord']]]])
Z([[6],[[7],[3,'addressList']],[3,'length']])
Z([3,'addressItem'])
Z([[7],[3,'addressList']])
Z([[6],[[7],[3,'addressItem']],[3,'id']])
Z([3,'onSelectAddress'])
Z([3,'address-item'])
Z([[7],[3,'addressItem']])
Z([[7],[3,'keyWord']])
Z([[6],[[7],[3,'addressItem']],[3,'title']])
Z([[7],[3,'showErrorView']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_65=true;
var x=['./pages/show/components/address/poi-select.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_65_1()
var cEDB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oFDB=_v()
_(cEDB,oFDB)
if(_oz(z,2,e,s,gg)){oFDB.wxVkey=1
}
var lGDB=_v()
_(cEDB,lGDB)
if(_oz(z,3,e,s,gg)){lGDB.wxVkey=1
var tIDB=_v()
_(lGDB,tIDB)
var eJDB=function(oLDB,bKDB,xMDB,gg){
var fODB=_mz(z,'view',['bindtap',7,'class',1,'data-item',2],[],oLDB,bKDB,gg)
var cPDB=_mz(z,'keyword-active',['keyWord',10,'title',1],[],oLDB,bKDB,gg)
_(fODB,cPDB)
_(xMDB,fODB)
return xMDB
}
tIDB.wxXCkey=4
_2z(z,5,eJDB,e,s,gg,tIDB,'addressItem','index','{{addressItem.id}}')
}
var aHDB=_v()
_(cEDB,aHDB)
if(_oz(z,12,e,s,gg)){aHDB.wxVkey=1
}
oFDB.wxXCkey=1
lGDB.wxXCkey=1
lGDB.wxXCkey=3
aHDB.wxXCkey=1
_(r,cEDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/address/poi-select.wxml'] = [$gwx_XC_65, './pages/show/components/address/poi-select.wxml'];else __wxAppCode__['pages/show/components/address/poi-select.wxml'] = $gwx_XC_65( './pages/show/components/address/poi-select.wxml' );
	;__wxRoute = "pages/show/components/address/poi-select";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/address/poi-select.js";define("pages/show/components/address/poi-select.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../../scripts/utils").debounce,e=getApp();Component({properties:{cityName:{type:String,value:""},hasMarginTop:{type:Boolean,value:!0}},data:{addressList:[],keyWord:"",showErrorView:!1},attached:function(){var i=wx.getSystemInfoSync();e.isIphone||wx.hideShareMenu(),this.setData({showBackImage:getCurrentPages().length>1,navigtaionFontSize:i.fontSizeSetting,navigtaionHeight:this.data.hasMarginTop?i.statusBarHeight:0,isIphone:e.isIphone}),this.onInput=t(this.onInput,300)},methods:{onTapCancel:function(){this.triggerEvent("close")},onInput:function(t){var e=t.detail.value;((e=e.trim()).length>=1||""===e)&&(this.setData({keyWord:e}),this.getPoiList(this.data.cityName,e))},onClearInput:function(){this.setData({keyWord:"",addressList:[],showErrorView:!1})},getPoiList:function(t,i){var a=this;e.request().get("/myshow/ajax/tx/V2/address/queryAddress").host("showApi").query({cityName:t,keyword:i,pageNo:1,pageSize:20}).end().then((function(t){return t.body})).then((function(t){var e=t.code,i=t.data;200===e?(a.setData({addressList:i.data,showErrorView:!1}),i.data&&i.data.length<=0&&a.setData({addressList:i.data,showErrorView:!0})):(a.setData({addressList:[],showErrorView:!1}),1700===e?wx.showToast({title:"请选择正确的城市",icon:"none",duration:1e3}):1701===e?wx.showToast({title:"请输入需要搜索的地址",icon:"none",duration:1e3}):120===e?wx.showToast({title:"请稍后再试~",icon:"none",duration:1e3}):500===e&&wx.showToast({title:"系统君走神",icon:"none",duration:1e3}))})).catch((function(t){return[]}))},onSelectAddress:function(t){var e=t.currentTarget.dataset.item,i={poiName:e.title,poiId:e.id,poiAddress:e.address,qqDistrictRegionCode:e.adcode,qqCityName:e.city||"",qqDistrictName:e.district||"",poiCategory:e.category};this.triggerEvent("selectAddress",i)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/address/poi-select.js'});require("pages/show/components/address/poi-select.js");