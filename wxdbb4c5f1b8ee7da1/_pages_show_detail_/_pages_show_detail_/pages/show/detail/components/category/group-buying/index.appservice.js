$gwx16_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_10 || [];
function gz$gwx16_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'category-group-buying'])
Z([a,[3,'content '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'originList']],[3,'length']],[1,1]],[1,'only-one-item'],[1,'']]])
Z([3,'item'])
Z([[7],[3,'showList']])
Z([3,'productId'])
Z([3,'onCountDownFinish'])
Z([[7],[3,'cityId']])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'showList']],[3,'length']],[1,1]]])
Z([[7],[3,'item']])
Z([[7],[3,'performanceId']])
Z([[2,'&&'],[[2,'<'],[[6],[[7],[3,'originList']],[3,'length']],[1,5]],[[7],[3,'showUpDown']]])
Z([3,'handleClickUpDown'])
Z([3,'show-up-down'])
Z([[7],[3,'isUp']])
Z([[2,'!'],[[7],[3,'isUp']]])
Z([[2,'>='],[[6],[[7],[3,'originList']],[3,'length']],[1,5]])
Z([[7],[3,'show']])
Z([3,'handleClose'])
Z([1,true])
Z([[7],[3,'popupInfo']])
Z([3,'index'])
Z(z[2])
Z([[7],[3,'originList']])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'originList']],[3,'length']],[1,1]]])
Z(z[8])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_10=true;
var x=['./pages/show/detail/components/category/group-buying/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_10_1()
var xAC=_n('view')
_rz(z,xAC,'class',0,e,s,gg)
var fCC=_n('view')
_rz(z,fCC,'class',1,e,s,gg)
var oFC=_v()
_(fCC,oFC)
var cGC=function(lIC,oHC,aJC,gg){
var eLC=_mz(z,'item',['bind:onCountDownFinish',5,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],lIC,oHC,gg)
_(aJC,eLC)
return aJC
}
oFC.wxXCkey=4
_2z(z,3,cGC,e,s,gg,oFC,'item','index','productId')
var cDC=_v()
_(fCC,cDC)
if(_oz(z,10,e,s,gg)){cDC.wxVkey=1
var bMC=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,13,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,14,e,s,gg)){xOC.wxVkey=1
}
oNC.wxXCkey=1
xOC.wxXCkey=1
_(cDC,bMC)
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,15,e,s,gg)){hEC.wxVkey=1
}
cDC.wxXCkey=1
hEC.wxXCkey=1
_(xAC,fCC)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,16,e,s,gg)){oBC.wxVkey=1
var oPC=_mz(z,'popup',['bind:tapclose',17,'hasMask',1,'info',2],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_mz(z,'item',['bind:onCountDownFinish',24,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],oTC,hSC,gg)
_(cUC,lWC)
return cUC
}
fQC.wxXCkey=4
_2z(z,22,cRC,e,s,gg,fQC,'item','index','productId')
_(oBC,oPC)
}
oBC.wxXCkey=1
oBC.wxXCkey=3
_(r,xAC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/group-buying/index.wxml'] = [$gwx16_XC_10, './pages/show/detail/components/category/group-buying/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/group-buying/index.wxml'] = $gwx16_XC_10( './pages/show/detail/components/category/group-buying/index.wxml' );
	;__wxRoute = "pages/show/detail/components/category/group-buying/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/category/group-buying/index.js";define("pages/show/detail/components/category/group-buying/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("miniprogram-computed");getApp().MovieComponent({behaviors:[t],properties:{list:{type:Array,value:[]},performanceId:{type:Number},cityId:{type:Number,observer:function(t){this.setData({cityId:t})}}},data:{originList:[],isUp:!1,show:!1,showList:[],showUpDown:!1,popupInfo:{title:"全部团购",class:"group-buy-popup"}},methods:{handleClickUpDown:function(){this.data.isUp?this.showTop1():(this.stats("b_movie_yau8a1ro_mc",{performance_id:this.properties.performanceId}),this.setData({showList:this.data.originList})),this.setData({isUp:!this.data.isUp})},showTop1:function(){this.setData({showList:this.data.originList.slice(0,1)})},handleOpenPopup:function(){this.stats("b_movie_yau8a1ro_mc",{performance_id:this.properties.performanceId}),this.stats("view","b_movie_u1qm498q_mv",{performance_id:this.properties.performanceId}),this.setData({show:!0}),this.triggerEvent("getGroupBuy")},handleClose:function(){this.setData({show:!1})},handleShowUpDown:function(){this.setData({showUpDown:!0})},onCountDownFinish:function(){this.triggerEvent("onCountDownFinish")}},computed:{showList:function(t){var i=t.list;return i.length>1?i.slice(0,1):i},showUpDown:function(t){return t.list.length>1},originList:function(t){return t.list}},ready:function(){this.properties.list.length>1&&this.stats("view","b_movie_yau8a1ro_mv",{performance_id:this.properties.performanceId}),this.stats("view","b_movie_ztrcbf6r_mv",{performance_id:this.properties.performanceId})}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/category/group-buying/index.js'});require("pages/show/detail/components/category/group-buying/index.js");