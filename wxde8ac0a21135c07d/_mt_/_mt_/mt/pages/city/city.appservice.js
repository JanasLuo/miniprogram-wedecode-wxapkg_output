$gwx16_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_44 || [];
function gz$gwx16_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cityPick'])
Z([3,'cityShow'])
Z([3,'citySearchClick'])
Z([3,'citySearchResShow'])
Z([[7],[3,'cityData']])
Z([[7],[3,'initCb']])
Z([[7],[3,'startGetData']])
Z([[7],[3,'startInitView']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_44=true;
var x=['./mt/pages/city/city.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_44_1()
var hE5=_mz(z,'mt-weapp-cityPick',['bind:cityPick',0,'bind:cityShow',1,'bind:searchClick',1,'bind:searchResShow',2,'config',3,'initCb',4,'startGetData',5,'startInitView',6],[],e,s,gg)
_(r,hE5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/city/city.wxml'] = [$gwx16_XC_44, './mt/pages/city/city.wxml'];else __wxAppCode__['mt/pages/city/city.wxml'] = $gwx16_XC_44( './mt/pages/city/city.wxml' );
	;__wxRoute = "mt/pages/city/city";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/city/city.js";define("mt/pages/city/city.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,i=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/slicedToArray"),r=i(require("../../../npm/@mtfe/mt-weapp-city/index.js")),a=require("../../../index/pages/city/config.js"),o=i(require("../../../utils/pt-report.js")),c=(require("../../../npm/@mtfe/archer/dist/es6/index.js").page,require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0})),u=require("../../../npm/@mtfe/mt-weapp-monitor/lib/index.js").default.getInstance().page,m=require("../../../utils/lx.js"),d=getApp();u({data:{initCb:function(){o.reduceAction("city_render",{type:"render",val:1})},startGetData:function(){},startInitView:function(){}},onLoad:function(e){var i=this,t=e.key;o.recordAction("city_render",{type:"render",tags:{key:t||"mt"}}),t&&a.config[t]?this.setData({cityData:a.config[t],key:t}):Promise.all([r.getCityInfo(),r.getLocalCity()]).then((function(e){var t=n(e,2),r=t[0],a=t[1];i.setData({key:"mt",cityData:{isShowSearch:!0,isShowCurrent:!0,currentCity:{id:r.id,name:r.name,lat:r.lat,lng:r.lng},isShowRecent:!0,recentStorage:"mt-recent-City",isShowHot:!0,hotCityList:[],totalCityList:[],localCity:a}})}))},onShow:function(){e=+new Date-0;var i=getCurrentPages();i&&i.length>=2&&("index/pages/mt/mt"===i[i.length-2].route&&(this.innerSource=!0));d.lxPvReport("c_369augie",{custom:{inner_source:this.innerSource}})},onHide:function(){o.pageHideReduce(),m.pageDisappear({duration:+new Date-e})},onUnload:function(){o.pageHideReduce(),m.pageDisappear({duration:+new Date-e})},cityPick:function(e){var i=this,n=e.detail,u=n,s=u.bid,_=u.valLab;o.recordAction("city_click",{type:"navigate",tags:{key:this.data.key}}),"mt"===this.data.key?r.getLocalCity().then((function(e){Number(e.id)===Number(n.id)&&(n=e),m.set("cityid",n.id),r.setCityInfo(n,{timestamp:Date.now()}),d.event.emit("cityChange",n);try{["b_group_levm4mp1_mc","b_group_0r6vnilj_mc"].indexOf(s)>=0&&m.setTag("group",{c_369augie:{bid:s}}),m.moduleClick(s,t(t({},_),{},{inner_source:i.innerSource}))}catch(e){console.warn("城市点击埋点失败",e)}c.navigateBack()})):a.state.resolve(n)},citySearchClick:function(){m.moduleClick("b_group_4iihohkw_mc",{inner_source:this.innerSource})},citySearchResShow:function(e){var i=this,t=e.detail,n=t.cityList,r=void 0===n?[]:n,a=t.currentCity;r.forEach((function(e){m.moduleView("b_group_levm4mp1_mv",{item_id:e.cityId,item_name:e.cityName,front_city_id:a.id,front_city_name:a.name,inner_source:i.innerSource})}))},cityShow:function(e){var i=e.detail,t=i.isShowSearch,n=i.currentCity,r=i.isShowRecent,a=i.isShowHot;t&&m.moduleView("b_group_4iihohkw_mv",{inner_source:this.innerSource}),m.moduleView("b_group_0r6vnilj_mv",{item_id:n.id,item_name:n.name,front_city_id:n.id,front_city_name:n.name,inner_source:this.innerSource}),r&&m.moduleView("b_group_etxb9a1w_mv",{item_id:n.id,item_name:n.name,front_city_id:n.id,front_city_name:n.name,inner_source:this.innerSource}),a&&m.moduleView("b_group_1yqvsvhl_mv",{item_id:n.id,item_name:n.name,front_city_id:n.id,front_city_name:n.name,inner_source:this.innerSource}),m.moduleView("b_group_m0ktjby8_mv",{item_id:n.id,item_name:n.name,front_city_id:n.id,front_city_name:n.name,inner_source:this.innerSource})},_eConfig:{fcp:[],fst:[],tti:["data.initCb"],times:{complete:"cityPick",getData:"data.startGetData",initView:"data.startInitView"}}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/city/city.js'});require("mt/pages/city/city.js");