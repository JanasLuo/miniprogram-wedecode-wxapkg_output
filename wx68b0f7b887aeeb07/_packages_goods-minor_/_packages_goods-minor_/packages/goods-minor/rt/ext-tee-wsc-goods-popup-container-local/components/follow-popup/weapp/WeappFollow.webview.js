$gwx64_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_73 || [];
function gz$gwx64_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([3,'a59d5'])
Z([[7],[3,'popOverlayStyle']])
Z([[7],[3,'show']])
Z([3,'_p'])
Z([3,'e2ada'])
Z([[8],'tap',[[8],'en',[1,'closePopup']]])
Z([3,'c760fd'])
Z([3,'d5d3d'])
Z([a,[[7],[3,'title']]])
Z([3,'c0e506'])
Z([a,[[7],[3,'subTitle']]])
Z([[7],[3,'newRiseFollower']])
Z(z[5])
Z([3,'c8839'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([a,[3,' '],[[7],[3,'btnText']],[3,' ']])
Z([3,'onContactBack'])
Z(z[5])
Z(z[15])
Z(z[16])
Z([3,'contact'])
Z([[7],[3,'messageImg']])
Z([[7],[3,'messagePath']])
Z([3,' '])
Z([1,true])
Z([a,z[17][1],z[17][2],z[17][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_73=true;
var x=['./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_73_1()
var f91=_n('view')
_rz(z,f91,'style',0,e,s,gg)
var c01=_mz(z,'a',['bind:_init',1,'customClass',1,'overlayStyle',2,'show',3],[],e,s,gg)
var hA2=_mz(z,'view',['bind:tap',5,'class',1,'data-t',2],[],e,s,gg)
_(c01,hA2)
var oB2=_n('view')
_rz(z,oB2,'class',8,e,s,gg)
var oD2=_n('view')
_rz(z,oD2,'class',9,e,s,gg)
var lE2=_oz(z,10,e,s,gg)
_(oD2,lE2)
_(oB2,oD2)
var aF2=_n('view')
_rz(z,aF2,'class',11,e,s,gg)
var tG2=_oz(z,12,e,s,gg)
_(aF2,tG2)
_(oB2,aF2)
var cC2=_v()
_(oB2,cC2)
if(_oz(z,13,e,s,gg)){cC2.wxVkey=1
var eH2=_mz(z,'button',['bind:tap',14,'class',1,'data-t',2],[],e,s,gg)
var bI2=_oz(z,17,e,s,gg)
_(eH2,bI2)
_(cC2,eH2)
}
else{cC2.wxVkey=2
var oJ2=_mz(z,'button',['bind:contact',18,'bind:tap',1,'class',2,'data-t',3,'openType',4,'sendMessageImg',5,'sendMessagePath',6,'sendMessageTitle',7,'showMessageCard',8],[],e,s,gg)
var xK2=_oz(z,27,e,s,gg)
_(oJ2,xK2)
_(cC2,oJ2)
}
cC2.wxXCkey=1
_(c01,oB2)
_(f91,c01)
_(r,f91)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxml'] = [$gwx64_XC_73, './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxml'] = $gwx64_XC_73( './packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxss'] = setCssToHead([".",[1],"a59d5{background-color:transparent!important;z-index:200;padding:36px 0;text-align:center}\n.",[1],"a59d5 .",[1],"e2ada{position:absolute;right:0;top:0;width:32px;height:32px;background-image:url(https://img01.yzcdn.cn/public_files/2018/05/16/c29879b23772965a3af7f5689ee61f58.png);background-repeat:no-repeat;background-size:100% 100%}\n.",[1],"c760fd{padding:24px 23px 30px;background:#fff;border-radius:8px}\n.",[1],"c760fd .",[1],"d5d3d{font-size:16px;font-family:PingFangSC-Medium}\n.",[1],"c760fd .",[1],"c0e506{margin:12px 0 28px;font-size:14px;color:#646566}\n.",[1],"c760fd .",[1],"c8839{border-radius:20px;width:270px;height:40px;line-height:40px;font-size:14px;color:#fff;background-image:linear-gradient(90deg,#f72a3e,#f65a1c)}\n.",[1],"a59d5__close{margin:20px auto 0;color:#fff;font-size:16px;padding:10px}\n.",[1],"a59d5__close,.",[1],"a59d5__close wx-image{width:28px;height:28px}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxss:1:767)",{path:"./packages/goods-minor/rt/ext-tee-wsc-goods-popup-container-local/components/follow-popup/weapp/WeappFollow.wxss"});
}