$gwx0_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_8 || [];
function gz$gwx0_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'voice-container '],[[7],[3,'theme']]])
Z([3,'video-image'])
Z([a,[3,'https://faceid-h5-1254418846.file.myqcloud.com/mp_verify_sdk/images/record-'],[[7],[3,'voiceStatus']],[3,'.png']])
Z([3,'voice-tips'])
Z([[7],[3,'voiceStatusMsg']])
Z([a,[[7],[3,'voiceStatusMsg']]])
Z([3,'请点击“开始检测”，然后在'])
Z([3,'color:red'])
Z([3,'5秒内'])
Z([3,'用普通话清晰、大声地朗读下面的文字。'])
Z([[2,'||'],[[2,'==='],[[7],[3,'voiceStatus']],[1,'pending']],[[2,'==='],[[7],[3,'voiceStatus']],[1,'start']]])
Z([3,'voice-content'])
Z([3,'“春眠不觉晓”'])
Z([3,'bottom-btns'])
Z([[2,'==='],[[7],[3,'voiceStatus']],[1,'pending']])
Z([3,'startRecorder'])
Z([3,'common-btn w100'])
Z([3,'primary'])
Z([3,'开始检测'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'voiceStatus']],[1,'start']],[[2,'<='],[[7],[3,'recordDuration']],[1,5]]])
Z([3,'stopRecorder'])
Z([3,'w100'])
Z([3,'warn'])
Z([3,'剩余'])
Z([a,[[2,'-'],[1,5],[[7],[3,'recordDuration']]],[3,'s']])
Z([[2,'==='],[[7],[3,'voiceStatus']],[1,'finish']])
Z([3,'handleVoiceTryAgain'])
Z(z[21])
Z(z[17])
Z([3,'继续认证'])
Z([[2,'==='],[[7],[3,'voiceStatus']],[1,'error']])
Z([3,'tryagainRecorder'])
Z(z[21])
Z(z[17])
Z([3,'重新检测'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_8=true;
var x=['./verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_8_1()
var fAE=_n('view')
_rz(z,fAE,'class',0,e,s,gg)
var hCE=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(fAE,hCE)
var oDE=_n('view')
_rz(z,oDE,'class',3,e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,4,e,s,gg)){cEE.wxVkey=1
var oFE=_oz(z,5,e,s,gg)
_(cEE,oFE)
}
else{cEE.wxVkey=2
var lGE=_oz(z,6,e,s,gg)
_(cEE,lGE)
var aHE=_n('text')
_rz(z,aHE,'style',7,e,s,gg)
var tIE=_oz(z,8,e,s,gg)
_(aHE,tIE)
_(cEE,aHE)
var eJE=_oz(z,9,e,s,gg)
_(cEE,eJE)
}
cEE.wxXCkey=1
_(fAE,oDE)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,10,e,s,gg)){cBE.wxVkey=1
var bKE=_n('view')
_rz(z,bKE,'class',11,e,s,gg)
var oLE=_oz(z,12,e,s,gg)
_(bKE,oLE)
_(cBE,bKE)
}
var xME=_n('view')
_rz(z,xME,'class',13,e,s,gg)
var oNE=_v()
_(xME,oNE)
if(_oz(z,14,e,s,gg)){oNE.wxVkey=1
var oRE=_mz(z,'button',['bindtap',15,'class',1,'type',2],[],e,s,gg)
var cSE=_oz(z,18,e,s,gg)
_(oRE,cSE)
_(oNE,oRE)
}
var fOE=_v()
_(xME,fOE)
if(_oz(z,19,e,s,gg)){fOE.wxVkey=1
var oTE=_mz(z,'button',['bindtap',20,'class',1,'type',2],[],e,s,gg)
var lUE=_oz(z,23,e,s,gg)
_(oTE,lUE)
var aVE=_n('text')
var tWE=_oz(z,24,e,s,gg)
_(aVE,tWE)
_(oTE,aVE)
_(fOE,oTE)
}
var cPE=_v()
_(xME,cPE)
if(_oz(z,25,e,s,gg)){cPE.wxVkey=1
var eXE=_mz(z,'button',['bindtap',26,'class',1,'type',2],[],e,s,gg)
var bYE=_oz(z,29,e,s,gg)
_(eXE,bYE)
_(cPE,eXE)
}
var hQE=_v()
_(xME,hQE)
if(_oz(z,30,e,s,gg)){hQE.wxVkey=1
var oZE=_mz(z,'button',['bindtap',31,'class',1,'type',2],[],e,s,gg)
var x1E=_oz(z,34,e,s,gg)
_(oZE,x1E)
_(hQE,oZE)
}
oNE.wxXCkey=1
fOE.wxXCkey=1
cPE.wxXCkey=1
hQE.wxXCkey=1
_(fAE,xME)
cBE.wxXCkey=1
_(r,fAE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxml'] = [$gwx0_XC_8, './verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxml'] = $gwx0_XC_8( './verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxss'] = setCssToHead([".",[1],"color-blue{color:#2d72f1}\n.",[1],"bg-gray{background:hsla(0,0%,61%,.1)}\n.",[1],"w100{width:100%}\n.",[1],"pdd0{padding:0}\n.",[1],"theme-green .",[1],"color{color:#1aad19}\n.",[1],"theme-blue .",[1],"color{color:#2d72f1}\n.",[1],"index-btn{margin:0 auto;width:60%}\n.",[1],"index-btn .",[1],"common-btn{color:#fff;font-size:",[0,36],"}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary]{background-color:#2d72f1}\n.",[1],"theme-blue .",[1],"common-btn-hover[type\x3dprimary]{background:rgba(45,114,241,.1)}\n.",[1],"theme-blue .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #0079ff;color:#0079ff}\n.",[1],"theme-blue .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#c0d5fb;border:none;color:#fff}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary]{background-color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn-hover[type\x3dprimary]{background-color:#e7f9ef}\n.",[1],"theme-green .",[1],"common-btn[type\x3dprimary][plain]{background-color:#fff;border:",[0,2]," solid #1aad19;color:#1aad19}\n.",[1],"theme-green .",[1],"common-btn[disabled][type\x3dprimary]{background-color:#b0e9ca;border:none}\n.",[1],"hint-error{color:#ef4b46;font-size:",[0,28],";min-height:",[0,38],";padding:",[0,20],"}\n.",[1],"weui-dialog__hd{line-height:inherit;margin-bottom:",[0,40],";padding:",[0,100]," 1.6em .5em}\n.",[1],"risk-tip-container{margin:0 auto ",[0,40],"}\n.",[1],"risk-tip{color:#999;font-size:",[0,28],";font-weight:400;margin:0 auto;text-align:left;white-space:normal;z-index:100001}\n.",[1],"voice-container{background-color:#fff;height:calc(100vh - 100px);margin-top:20px;position:relative;text-align:center;width:100vw}\n.",[1],"voice-container .",[1],"bottom-btns{bottom:8vh;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-around;justify-content:space-around;margin-left:10%;position:absolute;width:80%;z-index:3}\n.",[1],"voice-tips{margin-left:10%;margin-top:20px;width:80%}\n.",[1],"voice-content{font-size:20px;margin-top:80px;text-align:center}\n.",[1],"video-image{display:inline-block;height:96px;width:96px}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxss:1:858)",{path:"./verify_mpsdk/components/flow/IntentionVerify/components/voice/voice.wxss"});
}