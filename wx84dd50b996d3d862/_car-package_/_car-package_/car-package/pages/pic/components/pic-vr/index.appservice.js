$gwx9_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_56 || [];
function gz$gwx9_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'hasVrUrl']],[[7],[3,'hasExterior']]])
Z([3,'vr-box'])
Z([[2,'!=='],[[7],[3,'specId']],[1,0]])
Z([[7],[3,'hasVrUrl']])
Z([[7],[3,'showList']])
Z([1,false])
Z([3,'26'])
Z([1,500])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_56=true;
var x=['./car-package/pages/pic/components/pic-vr/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_56_1()
var oJT=_v()
_(r,oJT)
if(_oz(z,0,e,s,gg)){oJT.wxVkey=1
var cKT=_mz(z,'view',['class',1,'hidden',1],[],e,s,gg)
var oLT=_v()
_(cKT,oLT)
if(_oz(z,3,e,s,gg)){oLT.wxVkey=1
}
var lMT=_n('rotate-pics')
_rz(z,lMT,'list',4,e,s,gg)
_(cKT,lMT)
var aNT=_mz(z,'activity-open-float',['isFixed',5,'taskType',1,'zIndex',2],[],e,s,gg)
_(cKT,aNT)
oLT.wxXCkey=1
_(oJT,cKT)
}
oJT.wxXCkey=1
oJT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/pic/components/pic-vr/index.wxml'] = [$gwx9_XC_56, './car-package/pages/pic/components/pic-vr/index.wxml'];else __wxAppCode__['car-package/pages/pic/components/pic-vr/index.wxml'] = $gwx9_XC_56( './car-package/pages/pic/components/pic-vr/index.wxml' );
	;__wxRoute = "car-package/pages/pic/components/pic-vr/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/pic/components/pic-vr/index.js";define("car-package/pages/pic/components/pic-vr/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=function(e,r){if(!r&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=o(r);if(t&&t.has(e))return t.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var i=a?Object.getOwnPropertyDescriptor(e,s):null;i&&(i.get||i.set)?Object.defineProperty(n,s,i):n[s]=e[s]}n.default=e,t&&t.set(e,n);return n}(require("../../../../utils/api.js")),n=s(require("../../../../../requests/request.js")),a=s(require("../../../../../utils/debounce.js"));function s(e){return e&&e.__esModule?e:{default:e}}function o(e){if("function"!=typeof WeakMap)return null;var r=new WeakMap,t=new WeakMap;return(o=function(e){return e?t:r})(e)}function i(e){var r=getCurrentPages(),t=r[r.length-1];if(t.options&&t.options.colorIndex){var n=parseInt(t.options.colorIndex);return n>e.length?0:n}return 0}Component({properties:{seriesId:{type:Number,value:0},specId:{type:Number,value:0}},data:{isShow:!1,hasExterior:!1,exteriorUrl:"",hasVrUrl:!1,vrUrl:""},methods:{load:function(){var t=this;return r(e().mark((function r(){var n,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.data,a=n.isShow,!n.specId){e.next=4;break}return console.log("指定车型不展示VR图集"),e.abrupt("return");case 4:if(!a){e.next=7;break}return console.log("展示过了"),e.abrupt("return");case 7:return e.next=9,t.getVrInfoByCar();case 9:return e.next=11,t.getSeries3D();case 11:t.data.isShow=!0;case 12:case"end":return e.stop()}}),r)})))()},toVrScreen:(0,a.default)((function(){var e=this.data.exteriorUrl;e&&wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(e))})}),300),toVrClick:(0,a.default)((function(){var e=this.data,r=e.vrUrl,t=e.seriesId;getApp().AH_STAT.Event.stat("evt","click","auto_mini_series_pic_3d_click",{seriesId:t}),wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(r))})}),300),currentChange:(0,a.default)((function(e){var r=e.currentTarget.dataset.index,t=this.data,n=t.colorList;t.currentIndex!==parseInt(r)&&(this.triggerEvent("chage",parseInt(r)),this.setData({currentIndex:parseInt(r),showList:n[parseInt(r)].colorList}))}),300),getVrInfoByCar:function(){var n=this;return r(e().mark((function r(){var a,s,o,i,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data.seriesId,e.prev=1,e.next=4,t.getCarVrInfo({category:"car",seriesid:a});case 4:0===(s=e.sent).returncode&&(o=s.result,i=o.HasExterior,c=o.ExtInfo,n.setData({hasExterior:i,exteriorUrl:0===c.length||"".concat(c[0].ShowUrl,"&pagesrc=miniprogram")},(function(){n.getVrList()}))),e.next=10;break;case 8:e.prev=8,e.t0=e.catch(1);case 10:case"end":return e.stop()}}),r,null,[[1,8]])})))()},getVrList:function(){var n=this;return r(e().mark((function r(){var a,s,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data.seriesId,e.prev=1,e.next=4,t.getCarVrPics({sizelevel:"l2",category:"car",seriesid:a});case 4:0===(s=e.sent).returncode&&(r=s.result.color_list,o=r.map((function(e){return{colorId:e.ColorId,colorName:e.ColorName,colorCss:"background-color: #".concat(e.ColorValue,";"),colorList:e.Hori.Normal.map((function(e){return e.Url}))}})),c=i(o),n.setData({colorList:o,currentIndex:c,showList:o[c].colorList})),e.next=10;break;case 8:e.prev=8,e.t0=e.catch(1);case 10:return e.prev=10,e.finish(10);case 12:case"end":return e.stop()}var r}),r,null,[[1,8,10,12]])})))()},getSeries3D:function(){var t=this;return r(e().mark((function r(){var a,s,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data.seriesId,e.prev=1,e.next=4,n.default.getVr3DInfo({data:{position:"series_index",Terminal:5,seriesId:a}});case 4:if(!(s=e.sent).returncode){e.next=7;break}throw s;case 7:if((o=s.result.filter((function(e){return 5===e.terminal}))).length){e.next=10;break}throw s;case 10:t.setData({hasVrUrl:!0,vrUrl:o[0].url}),getApp().AH_STAT.Event.stat("evt","show","auto_mini_series_pic_3d_show",{seriesId:a}),e.next=16;break;case 14:e.prev=14,e.t0=e.catch(1);case 16:case"end":return e.stop()}}),r,null,[[1,14]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'car-package/pages/pic/components/pic-vr/index.js'});require("car-package/pages/pic/components/pic-vr/index.js");