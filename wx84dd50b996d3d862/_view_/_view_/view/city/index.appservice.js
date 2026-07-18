$gwx3_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_23 || [];
function gz$gwx3_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'prompt']]])
Z([3,'prompt'])
Z([1,false])
Z([3,'popup-oil'])
Z([3,'center'])
Z([[7],[3,'showPop']])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_23=true;
var x=['./view/city/index.wxml','/tmpl/prompt/prompt.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_23_1()
var lWJ=e_[x[0]].i
_ai(lWJ,x[1],e_,x[0],9,2)
var aXJ=_v()
_(r,aXJ)
var tYJ=_oz(z,1,e,s,gg)
var eZJ=_gd(x[0],tYJ,e_,d_)
if(eZJ){
var b1J=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
aXJ.wxXCkey=3
eZJ(b1J,b1J,aXJ,gg)
gg.f=cur_globalf
}
else _w(tYJ,x[0],10,14)
var o2J=_mz(z,'pop-up',['backgroundClick',2,'id',1,'position',2,'show',3],[],e,s,gg)
_(r,o2J)
var x3J=_mz(z,'app-privacy-setting',['bind:agree',6,'id',1],[],e,s,gg)
_(r,x3J)
lWJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/city/index.wxml'] = [$gwx3_XC_23, './view/city/index.wxml'];else __wxAppCode__['view/city/index.wxml'] = $gwx3_XC_23( './view/city/index.wxml' );
	;__wxRoute = "view/city/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/city/index.js";define("view/city/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../@babel/runtime/helpers/defineProperty"),i=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),n=(t=require("../../service/location.js"))&&t.__esModule?t:{default:t};var c=require("../../utils/city.js");Page({data:{city:{current:"北京",show:!1,list:[],data:[]},cityItems:c.searchCity(),hotcityList:[{cname:"北京",cid:"110100",pid:"110000"},{cname:"上海",cid:"310100",pid:"310000"},{cname:"广州",cid:"440100",pid:"440000"},{cname:"深圳",cid:"440300",pid:"440000"},{cname:"杭州",cid:"330100",pid:"330000"},{cname:"南京",cid:"320100",pid:"320000"},{cname:"武汉",cid:"420100",pid:"420000"},{cname:"天津",cid:"120100",pid:"120000"},{cname:"成都",cid:"510100",pid:"510000"}],navigationBarHeight:getApp().globalData.navigationBarHeight,unauthorized:!1,showPop:!1},onLoad:function(t){this.data.pageType=t.pageType,this.data.renderKey=t.renderKey,getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_select_city_pv");var e=0;try{e=getApp().globalData.windowWidth/750*100+getApp().globalData.navigationBarHeight}catch(t){}if(t.nationwide){var i=this.data.hotcityList;i.splice(-1),i.unshift({cname:"全国",cid:"0",pid:"0"}),this.setData({hotcityList:i})}this.checkLocation(),void 0!==t.cityid&&this.setData({cityid:t.cityid});for(var a=c.searchLetter,n=c.cityList(),r=wx.getSystemInfoSync().windowHeight,s=r/a.length,o=[],h=0;h<a.length;h++){var p={};p.name=a[h],p.tHeight=h*s,p.bHeight=(h+1)*s,o.push(p)}this.setData({pageWrapTop:e,winHeight:r,itemH:s,searchLetter:o,cityList:n})},onShow:function(){},checkLocation:function(){var t,e=this,n=getApp().globalData;wx.getSetting({success:(t=a(i().mark((function t(a){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a.authSetting["scope.userLocation"]&&-1!=n.locateInfo.errCode){t.next=3;break}return e.setData({showPop:!0,unauthorized:!0}),t.abrupt("return");case 3:e.getLocateArea();case 4:case"end":return t.stop()}}),t)}))),function(e){return t.apply(this,arguments)})})},closePop:function(){this.setData({showPop:!1})},openLocate:function(){var t=this,e=getApp().globalData;e.refusePrivacySetting?getApp().privacySetting():wx.openSetting({success:function(i){i.authSetting["scope.userLocation"]&&(e.locateArea=null,t.getLocateArea())}})},getLocateArea:function(){var t=this;n.default.getArea(!0,!0).then((function(e){t.setData({showPop:!1,unauthorized:!1,dingwei:{cityid:e.cityid,cityname:e.cityname,pid:e.provinceid,provincename:e.provincename}})}))},searchTap:function(){this.setData({showSearch:!0,"search.focus":!0})},searchBlur:function(){this.data.search.keyword||this.setData({showSearch:!1})},tapCity:function(){this.setData({"city.show":!0})},intoViewStart:function(t){var e=t.target.dataset.into;this.setData({intoProvinceView:"jump__".concat(e)})},selectProvince:function(t){var e=t.currentTarget.dataset,i=e.intoindex,a=e.provinceindex;this.data.city.list[i].list[a].list;wx.navigateTo({url:"/view/city/selcity?intoindex=".concat(i,"&provinceindex=").concat(a)})},searchChange:function(t){var e=t.detail.value,i=this.data.cityItems.filter((function(t,i){return t.cname.indexOf(e)>-1}));e?this.setData({"city.show":!1,"city.data":i}):this.setData({"city.show":!1,"city.data":[]}),this.setData({"search.keyword":e})},selectCity:function(t){var i=t.currentTarget.dataset,a=i.id,n=i.name,c=i.provinceid,r=i.provincename;if(a){getApp().globalData.cityVerify=!0;var s=getCurrentPages();if(this.setSelectCityTimes(),"pop"===this.data.pageType)return s[s.length-2].setData({selcity:{pageType:"pop",id:a,name:n,provinceid:c,provincename:r}}),void wx.navigateBack();if(parseInt(a)&&wx.setStorageSync("selcity",{isCache:!0,id:a,name:n,provinceid:c}),this.data.renderKey)return s[s.length-2].setData(e({},this.data.renderKey,{isCache:!0,id:a,name:n,provinceid:c})),void wx.navigateBack();s[s.length-2].setData({selcity:{isCache:!0,id:a,name:n,provinceid:c}}),wx.navigateBack()}},setSelectCityTimes:function(){var t=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],e=Date.parse(new Date)/(t?1e3:1);wx.setStorageSync("selectCityTimestamp",e)},privacyAgree:function(){var t=this;n.default.getArea(!0,!0).then((function(e){t.checkLocation()}))}});
},{isPage:true,isComponent:true,currentFile:'view/city/index.js'});require("view/city/index.js");