$gwx11_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_1 || [];
function gz$gwx11_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[7],[3,'scanGunSource']],[[7],[3,'ePlusSource']]],[[2,'!'],[[7],[3,'isReceiver']]]],[[7],[3,'bindMobileEncrypted']]])
Z([3,'diff-phone'])
Z([3,'diff-phone-bg'])
Z([a,[[7],[3,'imageCDNPath']],[3,'icon-diff-phone-bg.png']])
Z([3,'diff-phone-tips'])
Z([a,[3,'小程序登录手机'],[[7],[3,'bindMobileEncrypted']],[3,'和运单中收方联系方式不匹配，无法查询密钥']])
Z([3,'transfer-entrance'])
Z([3,'loading-bar-wrap'])
Z([3,'bar'])
Z([a,[3,'width:'],[[7],[3,'loadingWidth']],[3,'%;']])
Z([[6],[[7],[3,'notFoundOptions']],[3,'show']])
Z([3,'onClickNotFoundCompBtn'])
Z([[6],[[7],[3,'notFoundOptions']],[3,'buttonText']])
Z([[6],[[7],[3,'notFoundOptions']],[3,'name']])
Z([[6],[[7],[3,'notFoundOptions']],[3,'subtitle']])
Z([[6],[[7],[3,'notFoundOptions']],[3,'title']])
Z([3,'updateAccountCallback'])
Z([3,'toBindAccount'])
Z([3,'chooseAccountCallback'])
Z([3,'clickAutoLoginCallback'])
Z([3,'updateDoneCallback'])
Z([[7],[3,'exitApp']])
Z([3,'accountSyncDialog'])
Z([[7],[3,'openAccountSyncDialog']])
Z([[7],[3,'accoutDialogOption']])
Z([3,'startValidate'])
Z([[7],[3,'codeValidating']])
Z([[7],[3,'focus']])
Z([3,'waybill-third-validate'])
Z([[7],[3,'resetValidate']])
Z([[2,'!'],[[7],[3,'isFromWaybillShare']]])
Z([[7],[3,'showValidate']])
Z([3,'clickBtnCallback'])
Z([3,'dialog'])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_1=true;
var x=['./pages/common/transfer-entrance/transfer-entrance.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_1_1()
var oV=_v()
_(r,oV)
if(_oz(z,0,e,s,gg)){oV.wxVkey=1
var oX=_n('view')
_rz(z,oX,'class',1,e,s,gg)
var lY=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(oX,lY)
var aZ=_n('view')
_rz(z,aZ,'class',4,e,s,gg)
var t1=_oz(z,5,e,s,gg)
_(aZ,t1)
_(oX,aZ)
_(oV,oX)
}
else{oV.wxVkey=2
var e2=_n('view')
_rz(z,e2,'class',6,e,s,gg)
var b3=_n('view')
_rz(z,b3,'class',7,e,s,gg)
var o4=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
_(b3,o4)
_(e2,b3)
_(oV,e2)
}
var cW=_v()
_(r,cW)
if(_oz(z,10,e,s,gg)){cW.wxVkey=1
var x5=_mz(z,'not-found',['bind:clickBtn',11,'buttonText',1,'data-name',2,'subtitle',3,'title',4],[],e,s,gg)
_(cW,x5)
}
var o6=_mz(z,'account-sync-dialog',['bind:accountUpdate',16,'bind:cancel',1,'bind:chooseAccount',2,'bind:clickAutoLogin',3,'bind:updateDone',4,'exitApp',5,'id',6,'openAccountSyncDialog',7,'option',8],[],e,s,gg)
_(r,o6)
var f7=_mz(z,'waybill-third-validate',['bind:codeInputDone',25,'codeValidating',1,'focus',2,'id',3,'resetValidate',4,'showCloseValidate',5,'showValidate',6],[],e,s,gg)
_(r,f7)
var c8=_mz(z,'dialog',['bind:btn',32,'id',1],[],e,s,gg)
_(r,c8)
var h9=_n('toast')
_rz(z,h9,'id',34,e,s,gg)
_(r,h9)
oV.wxXCkey=1
cW.wxXCkey=1
cW.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common/transfer-entrance/transfer-entrance.wxml'] = [$gwx11_XC_1, './pages/common/transfer-entrance/transfer-entrance.wxml'];else __wxAppCode__['pages/common/transfer-entrance/transfer-entrance.wxml'] = $gwx11_XC_1( './pages/common/transfer-entrance/transfer-entrance.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/common/transfer-entrance/transfer-entrance.wxss'] = setCssToHead([".",[1],"transfer-entrance .",[1],"loading-bar-wrap{height:",[0,4],";width:100%}\n.",[1],"transfer-entrance .",[1],"bar{background:#6c9c2c;float:left;height:100%;line-height:150%;text-align:center;transition:all .8s}\n.",[1],"diff-phone .",[1],"diff-phone-bg{display:block;height:",[0,330],";margin:",[0,379]," auto ",[0,23],";width:",[0,500],"}\n.",[1],"diff-phone .",[1],"diff-phone-tips{color:#999;font-size:",[0,30],";margin:0 auto;text-align:center;width:",[0,570],"}\n",],undefined,{path:"./pages/common/transfer-entrance/transfer-entrance.wxss"});
}