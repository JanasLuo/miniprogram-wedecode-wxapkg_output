$gwx3_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_19 || [];
function gz$gwx3_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClose'])
Z([[7],[3,'show']])
Z([3,'guide'])
Z([3,'aspectFit'])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01XqXD1E1OAcQwYsjSG_!!6000000001665-2-tps-738-1311.png'])
Z([a,[3,'right:'],[[6],[[7],[3,'cardStyle']],[3,'right']],[3,'rpx; top:'],[[6],[[7],[3,'cardStyle']],[3,'top']],[3,'rpx']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_19=true;
var x=['./sub-package-market/pages/group-shelf/components/guide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_19_1()
var lKH=_mz(z,'t-overlay',['bind:tap',0,'visible',1],[],e,s,gg)
var aLH=_mz(z,'fish-image',['class',2,'mode',1,'src',2,'style',3],[],e,s,gg)
_(lKH,aLH)
_(r,lKH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/guide/index.wxml'] = [$gwx3_XC_19, './sub-package-market/pages/group-shelf/components/guide/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/guide/index.wxml'] = $gwx3_XC_19( './sub-package-market/pages/group-shelf/components/guide/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/guide/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/guide/index.js";define("sub-package-market/pages/group-shelf/components/guide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[402],{bs81:function(t,e,n){var i=n("BDsD"),o=n("3+UJ");Component({data:{show:!1,cardStyle:{}},attached:function(){this.checkGuide()},methods:{checkGuide:function(){return(0,i.mG)(this,void 0,void 0,(function(){var t,e,n,s,r,c,u,d,a,h=this;return(0,i.Jh)(this,(function(i){switch(i.label){case 0:return[4,this.isAddedToMyProgram()];case 1:return t=i.sent(),[4,o.tO.get(o.v_)];case 2:return e=i.sent(),t||e||(n=wx.getMenuButtonBoundingClientRect(),s=n.left,r=n.right,c=n.bottom,u=o.OB.windowWidth,d=(0,o.E7)((r-s)/4*3+(u-r))-100,a=(0,o.E7)(c)-74,this.setData({show:!0,cardStyle:{right:d,top:a}},(function(){(0,o.Ko)("/idleFishWechatMiniProgram.group-shelf.add_exp"),setTimeout((function(){h.setData({show:!1})}),3e3)})),o.tO.set(o.v_,(new Date).getTime())),[2]}}))}))},handleClose:function(){this.setData({show:!1})},isAddedToMyProgram:function(){return new Promise((function(t){wx.canIUse("checkIsAddedToMyMiniProgram")?wx.checkIsAddedToMyMiniProgram({success:function(e){t(e.added)},fail:function(){t(!1)}}):t(!0)}))}}})}},function(t){t.O(0,[9986,2993],(function(){return"bs81",t(t.s="bs81")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/guide/index.js'});require("sub-package-market/pages/group-shelf/components/guide/index.js");