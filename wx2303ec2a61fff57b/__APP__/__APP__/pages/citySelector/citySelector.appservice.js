$gwx_XC_120=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_120 || [];
function gz$gwx_XC_120_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_120_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'search-result-container'])
Z([[7],[3,'searchResultHide']])
Z([[7],[3,'searchResult']])
Z([3,'index'])
Z([3,'toggleCity'])
Z([3,'city'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'adCode']])
Z([[6],[[7],[3,'item']],[3,'adName']])
Z(z[9])
Z([[2,'==='],[[6],[[7],[3,'searchResult']],[3,'length']],[1,0]])
Z([3,'#ff9b26'])
Z([1,false])
Z([3,'group'])
Z([[7],[3,'cityGroup']])
Z(z[4])
Z([[7],[3,'index']])
Z(z[6])
Z([[7],[3,'group']])
Z(z[4])
Z(z[5])
Z([[7],[3,'city']])
Z([[6],[[7],[3,'city']],[3,'adCode']])
Z([[6],[[7],[3,'city']],[3,'adName']])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_120_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_120=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_120=true;
var x=['./pages/citySelector/citySelector.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_120_1()
var t7AB=_n('view')
_rz(z,t7AB,'class',0,e,s,gg)
var e8AB=_mz(z,'view',['class',1,'hidden',1],[],e,s,gg)
var o0AB=_v()
_(e8AB,o0AB)
var xABB=function(fCBB,oBBB,cDBB,gg){
var oFBB=_mz(z,'van-cell',['bind:tap',5,'class',1,'data-city',2,'data-code',3,'data-name',4,'title',5],[],fCBB,oBBB,gg)
_(cDBB,oFBB)
return cDBB
}
o0AB.wxXCkey=4
_2z(z,3,xABB,e,s,gg,o0AB,'item','index','index')
var b9AB=_v()
_(e8AB,b9AB)
if(_oz(z,11,e,s,gg)){b9AB.wxVkey=1
}
b9AB.wxXCkey=1
_(t7AB,e8AB)
var cGBB=_mz(z,'van-index-bar',['highlightColor',12,'sticky',1],[],e,s,gg)
var oHBB=_v()
_(cGBB,oHBB)
var lIBB=function(tKBB,aJBB,eLBB,gg){
var oNBB=_n('view')
oNBB.attr['useIconSlot']=true
var xOBB=_n('van-index-anchor')
_rz(z,xOBB,'index',17,tKBB,aJBB,gg)
_(oNBB,xOBB)
var oPBB=_v()
_(oNBB,oPBB)
var fQBB=function(hSBB,cRBB,oTBB,gg){
var oVBB=_mz(z,'van-cell',['bind:tap',21,'data-city',1,'data-code',2,'data-name',3,'title',4],[],hSBB,cRBB,gg)
_(oTBB,oVBB)
return oTBB
}
oPBB.wxXCkey=4
_2z(z,19,fQBB,tKBB,aJBB,gg,oPBB,'city','index','index')
_(eLBB,oNBB)
return eLBB
}
oHBB.wxXCkey=4
_2z(z,15,lIBB,e,s,gg,oHBB,'group','index','index')
_(t7AB,cGBB)
_(r,t7AB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_120";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_120();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/citySelector/citySelector.wxml'] = [$gwx_XC_120, './pages/citySelector/citySelector.wxml'];else __wxAppCode__['pages/citySelector/citySelector.wxml'] = $gwx_XC_120( './pages/citySelector/citySelector.wxml' );
	;__wxRoute = "pages/citySelector/citySelector";__wxRouteBegin = true;__wxAppCurrentFile__="pages/citySelector/citySelector.js";define("pages/citySelector/citySelector.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/slicedToArray");require("../../@babel/runtime/helpers/Objectentries");var e=r(require("@/utils/eventBus")),i=r(require("@/utils/location"));function r(t){return t&&t.__esModule?t:{default:t}}var n=require("../../request/common").reqAreaOptions;Page({data:{selectedCity:{},cityGroup:{},cityList:[],searchResult:[],searchResultHide:!0,cityListHide:!1,currentCity:null},getAreaOptions:function(){var e=this;n().then((function(i){var r=i.data,n=[],a={};r.forEach((function(t){n=n.concat(t.children)})),"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((function(t){a[t]=[]})),n.forEach((function(t){var e=t.label.substring(0,1).toLocaleUpperCase();delete t.children,a[e].push(t)})),a=Object.fromEntries(Object.entries(a).filter((function(e){var i=t(e,2),r=(i[0],i[1]);return Array.isArray(r)&&r.length>0}))),e.setData({cityGroup:a,cityList:n})}))},toggleCity:function(t){var i=t.currentTarget.dataset,r=i.code,n=i.name,a={adcode:r,city:n};"定位失败"!==n&&(wx.setStorageSync("SELECTED_CITY_KEY",a),e.default.trigger("changeLocation",a),wx.navigateBack())},fuzzyQuery:function(t,e){if(!e.trim())return[];e=e.toLowerCase();for(var i=new RegExp(e),r=[],n=0;n<t.length;n++)(i.test(t[n].adName)||i.test(t[n].label))&&r.push(t[n]);return r},onSearchInput:function(t){var e=t.detail.value;if(""===e.trim())this.setData({cityListHide:!1,searchResultHide:!0});else{var i=this.fuzzyQuery(this.data.cityList,e);this.setData({searchResult:i,cityListHide:!0,searchResultHide:!1})}},onLoad:function(){var t=this;this.getAreaOptions(),this.setData({currentCity:{city:"定位中..."}}),(0,i.default)().then((function(e){var i=e.city,r=e.adcode;t.setData({currentCity:{city:i,adcode:r}})})).catch((function(){t.setData({currentCity:{city:"定位失败"}})}))},onReady:function(){},onShow:function(){var t=wx.getStorageSync("SELECTED_CITY_KEY")||{};this.setData({selectedCity:t})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/citySelector/citySelector.js'});require("pages/citySelector/citySelector.js");