$gwx16_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_26 || [];
function gz$gwx16_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'group-buying'])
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
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_26=true;
var x=['./pages/show/detail/components/group-buying/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_26_1()
var l7G=_n('view')
_rz(z,l7G,'class',0,e,s,gg)
var t9G=_n('view')
_rz(z,t9G,'class',1,e,s,gg)
var oBH=_v()
_(t9G,oBH)
var xCH=function(fEH,oDH,cFH,gg){
var oHH=_mz(z,'item',['bind:onCountDownFinish',5,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],fEH,oDH,gg)
_(cFH,oHH)
return cFH
}
oBH.wxXCkey=4
_2z(z,3,xCH,e,s,gg,oBH,'item','index','productId')
var e0G=_v()
_(t9G,e0G)
if(_oz(z,10,e,s,gg)){e0G.wxVkey=1
var cIH=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,13,e,s,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(cIH,lKH)
if(_oz(z,14,e,s,gg)){lKH.wxVkey=1
}
oJH.wxXCkey=1
lKH.wxXCkey=1
_(e0G,cIH)
}
var bAH=_v()
_(t9G,bAH)
if(_oz(z,15,e,s,gg)){bAH.wxVkey=1
}
e0G.wxXCkey=1
bAH.wxXCkey=1
_(l7G,t9G)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,16,e,s,gg)){a8G.wxVkey=1
var aLH=_mz(z,'popup',['bind:tapclose',17,'hasMask',1,'info',2],[],e,s,gg)
var tMH=_v()
_(aLH,tMH)
var eNH=function(oPH,bOH,xQH,gg){
var fSH=_mz(z,'item',['bind:onCountDownFinish',24,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],oPH,bOH,gg)
_(xQH,fSH)
return xQH
}
tMH.wxXCkey=4
_2z(z,22,eNH,e,s,gg,tMH,'item','index','productId')
_(a8G,aLH)
}
a8G.wxXCkey=1
a8G.wxXCkey=3
_(r,l7G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/group-buying/index.wxml'] = [$gwx16_XC_26, './pages/show/detail/components/group-buying/index.wxml'];else __wxAppCode__['pages/show/detail/components/group-buying/index.wxml'] = $gwx16_XC_26( './pages/show/detail/components/group-buying/index.wxml' );
	;__wxRoute = "pages/show/detail/components/group-buying/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/group-buying/index.js";define("pages/show/detail/components/group-buying/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("miniprogram-computed");getApp().MovieComponent({behaviors:[t],properties:{list:{type:Array,value:[]},performanceId:{type:Number},cityId:{type:Number,observer:function(t){this.setData({cityId:t})}}},data:{originList:[],isUp:!1,show:!1,showList:[],showUpDown:!1,popupInfo:{title:"全部团购",class:"group-buy-popup"}},methods:{handleClickUpDown:function(){this.data.isUp?this.showTop1():(this.stats("b_movie_yau8a1ro_mc",{performance_id:this.properties.performanceId}),this.setData({showList:this.data.originList})),this.setData({isUp:!this.data.isUp})},showTop1:function(){this.setData({showList:this.data.originList.slice(0,1)})},handleOpenPopup:function(){this.stats("b_movie_yau8a1ro_mc",{performance_id:this.properties.performanceId}),this.stats("view","b_movie_u1qm498q_mv",{performance_id:this.properties.performanceId}),this.setData({show:!0}),this.triggerEvent("getGroupBuy")},handleClose:function(){this.setData({show:!1})},handleShowUpDown:function(){this.setData({showUpDown:!0})},onCountDownFinish:function(){this.triggerEvent("onCountDownFinish")}},computed:{showList:function(t){var i=t.list;return i.length>1?i.slice(0,1):i},showUpDown:function(t){return t.list.length>1},originList:function(t){return t.list}},ready:function(){this.properties.list.length>1&&this.stats("view","b_movie_yau8a1ro_mv",{performance_id:this.properties.performanceId}),this.stats("view","b_movie_ztrcbf6r_mv",{performance_id:this.properties.performanceId})}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/group-buying/index.js'});require("pages/show/detail/components/group-buying/index.js");