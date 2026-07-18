$gwx42_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_11 || [];
function gz$gwx42_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'city-item'])
Z([3,'city-list-page'])
Z([[2,'!'],[[7],[3,'isSearch']]])
Z(z[2])
Z([3,'cityGroup'])
Z([[7],[3,'letterArray']])
Z([3,'index'])
Z([[6],[[7],[3,'cityGroup']],[3,'list']])
Z(z[6])
Z([[9],[[9],[[9],[[8],'city',[[7],[3,'item']]],[[8],'checkedCityMap',[[7],[3,'checkedCityMap']]]],[[8],'checkedIcon',[[7],[3,'checkedIcon']]]],[[8],'uncheckedIcon',[[7],[3,'uncheckedIcon']]]])
Z(z[0])
Z([3,'city-list'])
Z([3,'true'])
Z([3,'height: 100vh'])
Z([[2,'>'],[[6],[[7],[3,'searchedCityList']],[3,'length']],[1,0]])
Z([[7],[3,'searchedCityList']])
Z(z[6])
Z(z[9])
Z(z[0])
Z([3,'closeSelectDialog'])
Z([3,'deleteSelectedCity'])
Z([[7],[3,'checkedCityArr']])
Z([[7],[3,'isShowDialog']])
Z([3,'toggleSelectedCities'])
Z([3,'selected-cities'])
Z([[2,'>'],[[6],[[7],[3,'checkedCityArr']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_11=true;
var x=['./pages/xuanfa/cloud-cinema/city-list.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["city-item"]=function(e,s,r,gg){
var z=gz$gwx42_XC_11_1()
var b=x[0]+':city-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/cloud-cinema/city-list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_11_1()
var lSG=e_[x[0]].j
var aTG=_n('view')
_rz(z,aTG,'class',1,e,s,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,2,e,s,gg)){tUG.wxVkey=1
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,3,e,s,gg)){eVG.wxVkey=1
var bWG=_v()
_(eVG,bWG)
var oXG=function(oZG,xYG,f1G,gg){
var h3G=_v()
_(f1G,h3G)
var o4G=function(o6G,c5G,l7G,gg){
var t9G=_v()
_(l7G,t9G)
var e0G=_oz(z,10,o6G,c5G,gg)
var bAH=_gd(x[0],e0G,e_,d_)
if(bAH){
var oBH=_1z(z,9,o6G,c5G,gg) || {}
var cur_globalf=gg.f
t9G.wxXCkey=3
bAH(oBH,oBH,t9G,gg)
gg.f=cur_globalf
}
else _w(e0G,x[0],1,1018)
return l7G
}
h3G.wxXCkey=2
_2z(z,7,o4G,oZG,xYG,gg,h3G,'item','index','index')
return f1G
}
bWG.wxXCkey=2
_2z(z,5,oXG,e,s,gg,bWG,'cityGroup','index','index')
}
else{eVG.wxVkey=2
var xCH=_mz(z,'scroll-view',['class',11,'scrollY',1,'style',2],[],e,s,gg)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,14,e,s,gg)){oDH.wxVkey=1
var fEH=_v()
_(oDH,fEH)
var cFH=function(oHH,hGH,cIH,gg){
var lKH=_v()
_(cIH,lKH)
var aLH=_oz(z,18,oHH,hGH,gg)
var tMH=_gd(x[0],aLH,e_,d_)
if(tMH){
var eNH=_1z(z,17,oHH,hGH,gg) || {}
var cur_globalf=gg.f
lKH.wxXCkey=3
tMH(eNH,eNH,lKH,gg)
gg.f=cur_globalf
}
else _w(aLH,x[0],1,1347)
return cIH
}
fEH.wxXCkey=2
_2z(z,15,cFH,e,s,gg,fEH,'item','index','index')
}
else{oDH.wxVkey=2
}
oDH.wxXCkey=1
_(eVG,xCH)
}
var bOH=_mz(z,'selected-city',['isEdit',-1,'bind:closeSelectDialog',19,'bind:deleteSelectedCity',1,'cities',2,'isShow',3],[],e,s,gg)
_(aTG,bOH)
var oPH=_mz(z,'view',['bind:tap',23,'class',1],[],e,s,gg)
var xQH=_v()
_(oPH,xQH)
if(_oz(z,25,e,s,gg)){xQH.wxVkey=1
}
xQH.wxXCkey=1
_(aTG,oPH)
tUG.wxXCkey=1
eVG.wxXCkey=1
_(r,aTG)
_ic(x[1],e_,x[0],e,s,r,gg);
lSG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/city-list.wxml'] = [$gwx42_XC_11, './pages/xuanfa/cloud-cinema/city-list.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/city-list.wxml'] = $gwx42_XC_11( './pages/xuanfa/cloud-cinema/city-list.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/city-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/city-list.js";define("pages/xuanfa/cloud-cinema/city-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../scripts/location"),i=(t=e)&&t.__esModule?t:{default:t},a=require("../constant/_image"),c=require("../../../scripts/utils");getApp().MoviePage({val_cid:"c_movie_3vnrjfn4",data:{checkedCityMap:{},checkedCityArr:[],searchIcon:a.searchIcon,checkedIcon:a.checkedIcon,uncheckedIcon:a.uncheckedIcon,upArrowIcon:a.upArrowIcon,noThingIcon:a.noThingIcon,isShowDialog:!1},onLoad:function(){var t=this;this.getCityData(),this.handleInput=(0,c.debounce)(this.handleInput.bind(this),500),this.getOpenerEventChannel().on("initCityList",(function(e){var i=e.checkedCityMap,a=Object.values(i);t.setData({checkedCityMap:i,checkedCityArr:a})}))},getCityData:function(){var t=this;wx.showLoading({title:"正在加载",mask:!0}),i.default.getCitysFromCache().then((function(e){var i=Object.keys(e.letterMap).map((function(t){return{letter:t,list:e.letterMap[t]}})),a=[],c=[];i.forEach((function(t){c.push({label:t.letter}),a=a.concat(t.list)})),t.setData({letterArray:i,navList:c,cityList:a}),wx.hideLoading()})).catch((function(e){wx.hideLoading(),t.handleError(e,!0)}))},selectCity:function(t){var e=t.currentTarget.dataset,i=e.id,a=e.city,c=this.data,n=c.checkedCityMap,s=c.checkedCityArr;if(n[i])delete n[i];else{if(s.length>=10)return void this.toast("指定城市数量最多支持10个");n[i]=a}this.setData({checkedCityMap:n,checkedCityArr:Object.values(n)})},toggleSelectedCities:function(){var t=this.data.isShowDialog;t||this.stats("b_movie_v1b10dpr_mc"),this.setData({isShowDialog:!t})},deleteSelectedCity:function(t){this.stats("b_movie_py7866ui_mc");var e=t.detail.city,i=this.data.checkedCityMap;delete i[e.id];var a=Object.values(i);this.setData({checkedCityMap:i,checkedCityArr:a,isShowDialog:a.length>0})},closeSelectDialog:function(){this.setData({isShowDialog:!1})},navTo:function(t){var e=t.currentTarget.dataset.id;this.setData({toView:e})},confirm:function(){var t=this.data.checkedCityMap;this.getOpenerEventChannel().emit("updateCityList",{checkedCityMap:t}),wx.navigateBack()},handleInput:function(t){var e=t.detail.value,i=this.data.cityList.filter((function(t){return t.nm&&t.nm.includes(e)}));this.setData({isSearch:e.length>0,keywords:e,searchedCityList:i})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/city-list.js'});require("pages/xuanfa/cloud-cinema/city-list.js");