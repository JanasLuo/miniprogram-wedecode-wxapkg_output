$gwx7_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_0 || [];
function gz$gwx7_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClose'])
Z([1,500])
Z([[7],[3,'show']])
Z([3,'relative-container'])
Z([3,'card-img'])
Z([1,741])
Z([[7],[3,'cardImg']])
Z([1,492])
Z([3,'fish-img'])
Z([1,130])
Z([[7],[3,'fishImg']])
Z([1,202])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_0=true;
var x=['./sub-package-comp/comp-list/favourite-notification/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_0_1()
var oB=_mz(z,'t-overlay',['bindtap',0,'duration',1,'visible',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_mz(z,'fish-image',['class',4,'height',1,'src',2,'width',3],[],e,s,gg)
_(xC,oD)
var fE=_mz(z,'fish-image',['class',8,'height',1,'src',2,'width',3],[],e,s,gg)
_(xC,fE)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/favourite-notification/index.wxml'] = [$gwx7_XC_0, './sub-package-comp/comp-list/favourite-notification/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/favourite-notification/index.wxml'] = $gwx7_XC_0( './sub-package-comp/comp-list/favourite-notification/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/favourite-notification/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/favourite-notification/index.js";define("sub-package-comp/comp-list/favourite-notification/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[7150],{qSg9:function(e,t,n){var i=n("BDsD"),o=n("3+UJ"),c=n("mjYm");Component({properties:{zIndex:{type:Number,value:1e5},visible:{type:Boolean,value:!1}},data:{show:!1,cardImg:"https://gw.alicdn.com/imgextra/i3/O1CN01r52e3w1bIUDZ0UbBu_!!6000000003442-2-tps-984-1482.png",fishImg:"https://gw.alicdn.com/imgextra/i4/O1CN01YVgE9P24uc2t6SRN1_!!6000000007451-2-tps-404-260.png",cardStyle:{}},attached:function(){this.handleShowGuide()},methods:{handleClose:function(){this.setData({show:!1}),o.ap.clkReport("/idleFishWechatMiniProgram.wx_minipage.collect_click")},handleShowGuide:function(){var e=this;(0,o.Xr)((function(){return(0,i.mG)(e,void 0,void 0,(function(){var e;return(0,i.Jh)(this,(function(t){switch(t.label){case 0:return[4,(e=getCurrentPages())[e.length-1].$luxuryCompListPromise];case 1:return t.sent().length>0||this.checkCollect(),[2]}}))}))}),c.Hr.P2)},checkCollect:function(){return(0,i.mG)(this,void 0,void 0,(function(){var e,t,n,c,r,s,a,u,h;return(0,i.Jh)(this,(function(i){switch(i.label){case 0:return[4,new Promise((function(e){wx.canIUse("checkIsAddedToMyMiniProgram")?wx.checkIsAddedToMyMiniProgram({success:function(t){e(t.added)},fail:function(){e(!1)}}):e(!0)}))];case 1:return e=i.sent(),[4,o.tO.get(o.W1,!1)];case 2:return t=i.sent(),!e&&((new Date).getTime()-t>2592e6||!t)&&(n=wx.getMenuButtonBoundingClientRect(),c=n.left,r=n.right,s=n.bottom,a=o.OB.windowWidth,u=(0,o.E7)((r-c)/4*3+(a-r))-100,h=(0,o.E7)(s)+16,this.setData({show:!0,cardStyle:{right:u,top:h}},(function(){o.ap.expReport("/idleFishWechatMiniProgram.wx_minipage.collect_page")})),o.tO.set(o.W1,(new Date).getTime(),!1)),[2]}}))}))}}})}},function(e){e.O(0,[9986,2993],(function(){return"qSg9",e(e.s="qSg9")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/favourite-notification/index.js'});require("sub-package-comp/comp-list/favourite-notification/index.js");