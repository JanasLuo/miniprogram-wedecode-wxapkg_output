$gwx58_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_29 || [];
function gz$gwx58_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClose'])
Z([1,true])
Z([3,'border-radius:8rpx;'])
Z([[7],[3,'show']])
Z([[7],[3,'status']])
Z([3,'20000'])
Z([3,'slide-popup'])
Z([3,'slide-popup__title'])
Z([3,'请完成安全验证'])
Z(z[0])
Z([3,'slide-popup__title__close'])
Z([3,'cross'])
Z([3,'16px'])
Z([3,'content'])
Z([3,'handleBGLoad'])
Z([3,'handleRefresh'])
Z([a,[3,'slide-popup__display slide-popup__display--'],z[4]])
Z([[7],[3,'slideData']])
Z(z[4])
Z([3,'component-display__area'])
Z([a,[3,'top: '],[[7],[3,'cy']],[3,'px;left: '],[[2,'||'],[[6],[[7],[3,'slideData']],[3,'initLeft']],[1,0]],[3,'px']])
Z([1,false])
Z([[6],[[7],[3,'touch']],[3,'handleDisplayMove']])
Z([3,'handleTouchEnd'])
Z(z[23])
Z([3,'component-display__area-block'])
Z([3,'horizontal'])
Z([[2,'!=='],[[7],[3,'status']],[1,'ready']])
Z([[7],[3,'moveX']])
Z([3,'handleIconLoad'])
Z([3,'component-display__area-image'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'slideData']],[3,'smallUrl']])
Z([a,[3,'width: '],[[7],[3,'samllImgWith']],[3,'px;height: '],[[7],[3,'samllImgWith']],[3,'px;']])
Z(z[15])
Z([a,[3,'slide-popup__control--'],z[4]])
Z(z[17])
Z(z[4])
Z([[7],[3,'statusText']])
Z([3,'slide-popup__control-movables'])
Z([a,[3,'left: '],[[6],[[7],[3,'slideData']],[3,'initLeft']],z[33][5]])
Z(z[21])
Z([[6],[[7],[3,'touch']],[3,'handleTouchMove']])
Z(z[23])
Z(z[23])
Z([3,'slide-popup__control-movables__block'])
Z(z[26])
Z(z[27])
Z(z[28])
Z([3,'slide-popup__control-movables__view'])
Z([3,'#fff'])
Z([3,'top: 50%;transform: translateY(50%);'])
Z([[7],[3,'slideIconName']])
Z([3,'18px'])
Z([3,'slide-popup__control-mask slide-popup__control-mask--inner'])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_29=true;
var x=['./packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/slide-captcha/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_29_1()
var oVK=_n('view')
var fWK=_mz(z,'c',['bind:close',0,'closeOnClickOverlay',1,'customStyle',1,'show',2,'status',3,'zIndex',4],[],e,s,gg)
var cXK=_n('view')
_rz(z,cXK,'class',6,e,s,gg)
var hYK=_n('view')
_rz(z,hYK,'class',7,e,s,gg)
var oZK=_n('text')
var c1K=_oz(z,8,e,s,gg)
_(oZK,c1K)
_(hYK,oZK)
var o2K=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var l3K=_mz(z,'d',['name',11,'size',1],[],e,s,gg)
_(o2K,l3K)
_(hYK,o2K)
_(cXK,hYK)
var a4K=_n('view')
_rz(z,a4K,'class',13,e,s,gg)
var t5K=_mz(z,'a',['bind:load',14,'bind:refresh',1,'class',2,'slideData',3,'status',4],[],e,s,gg)
var e6K=_mz(z,'movable-area',['class',19,'style',1],[],e,s,gg)
var b7K=_mz(z,'movable-view',['animation',21,'bindchange',1,'bindtouchcancel',2,'bindtouchend',3,'class',4,'direction',5,'disabled',6,'x',7],[],e,s,gg)
var o8K=_mz(z,'image',['bindload',29,'class',1,'mode',2,'src',3,'style',4],[],e,s,gg)
_(b7K,o8K)
_(e6K,b7K)
_(t5K,e6K)
_(a4K,t5K)
var x9K=_mz(z,'b',['bind:refresh',34,'class',1,'slideData',2,'status',3,'statusText',4],[],e,s,gg)
var o0K=_mz(z,'movable-area',['class',39,'style',1],[],e,s,gg)
var fAL=_mz(z,'movable-view',['animation',41,'bindchange',1,'bindtouchcancel',2,'bindtouchend',3,'class',4,'direction',5,'disabled',6,'x',7],[],e,s,gg)
var cBL=_n('view')
_rz(z,cBL,'class',49,e,s,gg)
var hCL=_mz(z,'d',['color',50,'customStyle',1,'name',2,'size',3],[],e,s,gg)
_(cBL,hCL)
_(fAL,cBL)
_(o0K,fAL)
var oDL=_n('view')
_rz(z,oDL,'class',54,e,s,gg)
_(o0K,oDL)
_(x9K,o0K)
_(a4K,x9K)
_(cXK,a4K)
_(fWK,cXK)
_(oVK,fWK)
_(r,oVK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_29";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/slide-captcha/index.wxml'] = [$gwx58_XC_29, './packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/slide-captcha/index.wxml'];else __wxAppCode__['packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/slide-captcha/index.wxml'] = $gwx58_XC_29( './packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/slide-captcha/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/slide-captcha/index.wxss'] = setCssToHead([[2,"./packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/slide-captcha/common.wxss"],".",[1],"slide-popup{width:",[0,632],";padding:",[0,34]," ",[0,36]," ",[0,48],";box-sizing:border-box}\n.",[1],"slide-popup__title{position:relative;display:block;margin-bottom:",[0,40],";font-size:",[0,40],"}\n.",[1],"slide-popup__title__close{position:absolute;right:0;top:50%;transform:translateY(-50%);color:#999}\n.",[1],"component-display__area{position:absolute;bottom:0;right:0;width:auto;height:auto}\n.",[1],"component-display__area-block{position:absolute;left:0;height:auto;width:auto}\n.",[1],"component-display__area-block\x3ewx-image{display:block}\n.",[1],"slide-popup__control-movables{position:absolute;height:100%;width:auto;top:0;right:0;z-index:10}\n.",[1],"slide-popup__control-movables__block{position:absolute;top:0;width:",[0,100],";height:100%;z-index:20}\n.",[1],"slide-popup__control-movables__view{position:absolute;top:0;left:0;width:100%;height:100%;background:#38f;border-radius:",[0,4],";text-align:center}\n.",[1],"slide-popup__control-mask{position:absolute;z-index:10;left:0;top:0;box-sizing:border-box;height:100%;border:1px solid rgba(51,136,255,.3);background:rgba(51,136,255,.16);border-right:0;border-top-left-radius:",[0,4],";border-bottom-left-radius:",[0,4],"}\n.",[1],"slide-popup__control-mask--inner{border-left:0!important;width:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/slide-captcha/index.wxss:1:479)",{path:"./packages/async-main/@y/behavior-verify/src/miniapp/weapp/slide/components/slide-captcha/index.wxss"});
}