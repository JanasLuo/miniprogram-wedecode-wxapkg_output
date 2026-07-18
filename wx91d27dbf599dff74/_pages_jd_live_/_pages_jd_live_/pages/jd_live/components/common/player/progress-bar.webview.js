$gwx83_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_11 || [];
function gz$gwx83_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'playVideoBox ^^video-process-bar'])
Z([3,'left'])
Z([3,'process-content'])
Z([3,'togglePlaying'])
Z([3,'view btnContainer'])
Z([a,[3,'playBtn '],[[2,'?:'],[[2,'!'],[[7],[3,'paused']]],[1,'active'],[1,'']]])
Z([3,'view videoTimer'])
Z([a,[[7],[3,'videoTimeStart']]])
Z([3,'handleProgressClick'])
Z([3,'view progress-bar'])
Z([3,'nr-controller-progress'])
Z([3,'progress'])
Z([3,'nr-controller-progress controller-progress-passed'])
Z([a,[3,'width:'],[[7],[3,'videoProgressPercent']]])
Z([3,'commitTimeChange'])
Z([3,'moveDragging'])
Z([3,'searchTime'])
Z([3,'nr-controller-dot'])
Z(z[6])
Z([a,[[7],[3,'videoTimeEnd']]])
Z([3,'right'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_11=true;
var x=['./pages/jd_live/components/common/player/progress-bar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_11_1()
var hGH=_n('view')
_rz(z,hGH,'class',0,e,s,gg)
var oHH=_n('slot')
_rz(z,oHH,'name',1,e,s,gg)
_(hGH,oHH)
var cIH=_n('view')
_rz(z,cIH,'class',2,e,s,gg)
var oJH=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var lKH=_n('i')
_rz(z,lKH,'class',5,e,s,gg)
_(oJH,lKH)
_(cIH,oJH)
var aLH=_n('view')
_rz(z,aLH,'class',6,e,s,gg)
var tMH=_oz(z,7,e,s,gg)
_(aLH,tMH)
_(cIH,aLH)
var eNH=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var bOH=_mz(z,'view',['class',10,'id',1],[],e,s,gg)
var oPH=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var xQH=_mz(z,'view',['catchtouchend',14,'catchtouchmove',1,'catchtouchstart',2,'class',3],[],e,s,gg)
_(oPH,xQH)
_(bOH,oPH)
_(eNH,bOH)
_(cIH,eNH)
var oRH=_n('view')
_rz(z,oRH,'class',18,e,s,gg)
var fSH=_oz(z,19,e,s,gg)
_(oRH,fSH)
_(cIH,oRH)
_(hGH,cIH)
var cTH=_n('slot')
_rz(z,cTH,'name',20,e,s,gg)
_(hGH,cTH)
_(r,hGH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/player/progress-bar.wxml'] = [$gwx83_XC_11, './pages/jd_live/components/common/player/progress-bar.wxml'];else __wxAppCode__['pages/jd_live/components/common/player/progress-bar.wxml'] = $gwx83_XC_11( './pages/jd_live/components/common/player/progress-bar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/common/player/progress-bar.wxss'] = setCssToHead([".",[1],"playVideoBox{position:absolute;right:0;bottom:0;left:0;z-index:1;transition:bottom .3s ease}\n.",[1],"playVideoBox,.",[1],"process-content{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;-webkit-user-select:none;user-select:none}\n.",[1],"process-content{-webkit-flex:1;flex:1;background:rgba(0,0,0,.3);border-radius:19px;height:38px;padding:0 6px}\n.",[1],"process-content\x3e.",[1],"view{margin-left:6px;margin-right:6px}\n.",[1],"playVideoBox.",[1],"hideContorl{bottom:-30px}\n.",[1],"process-content .",[1],"btnContainer{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;margin-left:0;margin-right:0;width:38px;height:38px;-webkit-flex:0 0 auto;flex:0 0 auto}\n.",[1],"process-content .",[1],"playBtn{display:inline-block;-webkit-align-items:center;align-items:center;width:15px;height:16px;background:url(https://storage.360buyimg.com/privatedomain/prod/miniprogram/assets/player_play.png) no-repeat;background-size:100%}\n.",[1],"process-content .",[1],"playBtn.",[1],"active{height:16px;background:url(https://storage.360buyimg.com/privatedomain/prod/miniprogram/assets/player_pause.png) no-repeat;background-size:100% 100%}\n.",[1],"process-content .",[1],"progress-bar{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-align-items:center;align-items:center;height:20px}\n.",[1],"process-content .",[1],"progress-bar .",[1],"slider{margin:0}\n.",[1],"process-content .",[1],"nr-controller-progress{position:relative;width:100%;height:4px;background-color:hsla(0,0%,100%,.5);border-radius:100px}\n.",[1],"process-content .",[1],"controller-progress-passed{position:absolute;top:0;left:0;min-width:8px;max-width:calc(100% - 8px);background:#ff3a3a;-webkit-user-select:none;user-select:none}\n.",[1],"process-content .",[1],"nr-controller-dot{position:absolute;top:-6px;right:-8px;z-index:5;width:16px;height:16px;background-color:#fff;border-radius:50%}\n.",[1],"process-content .",[1],"videoTimer{font-family:Helvetica Neue,Helvetica,Tahoma,Monospace,sans-serif;font-size:10px;line-height:30px;color:#fff}\n",],undefined,{path:"./pages/jd_live/components/common/player/progress-bar.wxss"});
}