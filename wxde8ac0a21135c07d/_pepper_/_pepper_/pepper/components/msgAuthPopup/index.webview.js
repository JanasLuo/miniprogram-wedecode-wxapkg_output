$gwx46_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_23 || [];
function gz$gwx46_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scale'])
Z([[2,'&&'],[[7],[3,'isPopupShow']],[[7],[3,'isShow']]])
Z([[2,'!'],[[7],[3,'isShowTip']]])
Z([3,'message-popup-content'])
Z([3,'popup-title'])
Z([a,[[7],[3,'title']]])
Z([3,'popup-desc'])
Z([a,[[7],[3,'desc']]])
Z([3,'cancel'])
Z([a,[3,'close-btn '],[[2,'?:'],[[7],[3,'forMt']],[1,'close-btn-mt'],[1,'']]])
Z([3,'hover'])
Z([3,'popup-img'])
Z([3,'aspectFit'])
Z([[7],[3,'imgUrl']])
Z([3,'subscribe'])
Z([3,'popup-confrim-btn'])
Z(z[10])
Z([a,[[7],[3,'btnText']]])
Z([3,'tip-panel'])
Z([a,[3,'msg-tip '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'subscribeIds']],[[2,'>'],[[6],[[7],[3,'subscribeIds']],[3,'length']],[1,2]]],[[2,'<='],[[7],[3,'screenWidth']],[1,375]]],[1,'msg-tip-small'],[1,'']]])
Z([[7],[3,'tipImgSrc']])
Z([[7],[3,'tipStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_23=true;
var x=['./pepper/components/msgAuthPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_23_1()
var aRW=_mz(z,'popup',['animType',0,'isPopupShow',1],[],e,s,gg)
var tSW=_v()
_(aRW,tSW)
if(_oz(z,2,e,s,gg)){tSW.wxVkey=1
var eTW=_n('view')
_rz(z,eTW,'class',3,e,s,gg)
var bUW=_n('view')
_rz(z,bUW,'class',4,e,s,gg)
var oVW=_oz(z,5,e,s,gg)
_(bUW,oVW)
_(eTW,bUW)
var xWW=_n('view')
_rz(z,xWW,'class',6,e,s,gg)
var oXW=_oz(z,7,e,s,gg)
_(xWW,oXW)
_(eTW,xWW)
var fYW=_mz(z,'view',['bindtap',8,'class',1,'hoverClass',2],[],e,s,gg)
_(eTW,fYW)
var cZW=_mz(z,'image',['class',11,'mode',1,'src',2],[],e,s,gg)
_(eTW,cZW)
var h1W=_mz(z,'view',['bindtap',14,'class',1,'hoverClass',2],[],e,s,gg)
var o2W=_oz(z,17,e,s,gg)
_(h1W,o2W)
_(eTW,h1W)
_(tSW,eTW)
}
else{tSW.wxVkey=2
var c3W=_n('view')
_rz(z,c3W,'class',18,e,s,gg)
var o4W=_mz(z,'image',['class',19,'src',1,'style',2],[],e,s,gg)
_(c3W,o4W)
_(tSW,c3W)
}
tSW.wxXCkey=1
tSW.wxXCkey=3
tSW.wxXCkey=3
_(r,aRW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/msgAuthPopup/index.wxml'] = [$gwx46_XC_23, './pepper/components/msgAuthPopup/index.wxml'];else __wxAppCode__['pepper/components/msgAuthPopup/index.wxml'] = $gwx46_XC_23( './pepper/components/msgAuthPopup/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pepper/components/msgAuthPopup/index.wxss'] = setCssToHead([[2,"./pepper/common/commonStyle.wxss"],".",[1],"hover{opacity:.5;transition:opacity .2s}\n.",[1],"popup-close-btn{background:hsla(0,0%,100%,.21);height:",[0,64],";margin-top:",[0,60],";width:",[0,64],"}\n.",[1],"close-btn{align-items:center;display:flex;height:",[0,60],";justify-content:center;position:absolute;right:",[0,16],";top:",[0,10],";width:",[0,60],"}\n.",[1],"close-btn::before{transform:rotate(45deg)}\n.",[1],"close-btn::after,.",[1],"close-btn::before{background-color:#999;content:\x22\x22;height:1px;position:absolute;width:",[0,36],"}\n.",[1],"close-btn::after{transform:rotate(-45deg)}\n.",[1],"close-btn-mt{transform:translateX(",[0,-10],")}\n.",[1],"popup-title{font-family:MtFin-Bold\\, PingFangSC-Regular;font-size:",[0,44],";line-height:",[0,62],"}\n.",[1],"popup-desc,.",[1],"popup-title{color:#222;font-weight:400}\n.",[1],"popup-desc{font-family:PingFangSC-Regular;font-size:",[0,30],";line-height:",[0,42],";margin-top:",[0,12],";position:relative}\n.",[1],"popup-desc::after,.",[1],"popup-desc::before{background:url(https://p0.meituan.net/scarlett/527edf6f2b65dcfd93c311bd339f9be0386.png) 50% 50% no-repeat;background-size:",[0,46]," ",[0,22],";content:\x22\x22;height:",[0,22],";position:absolute;top:50%;transform:translateY(-50%);width:",[0,46],"}\n.",[1],"popup-desc::after{right:",[0,-66],"}\n.",[1],"popup-desc::before{left:",[0,-66],";transform:translateY(-50%) rotate(180deg)}\n.",[1],"coupon-content{justify-content:center}\n.",[1],"coupon-content,.",[1],"message-popup-content{align-items:center;display:flex;flex-direction:column}\n.",[1],"message-popup-content{background:#fff;border-radius:",[0,20],";box-sizing:border-box;overflow:hidden;padding:",[0,60]," ",[0,30]," ",[0,30],";position:relative;width:72vw}\n.",[1],"popup-confrim-btn{align-items:center;background-color:#ffd100;border-radius:",[0,45],";color:#222;display:flex;font-size:",[0,32],";font-weight:700;height:",[0,90],";justify-content:center;margin-top:",[0,50],";width:100%}\n.",[1],"cancel-btn{color:#666;font-size:",[0,24],";padding:",[0,28]," 0;text-align:center;width:100%}\n.",[1],"popup-img{height:",[0,200],";margin:",[0,38]," 0 0;width:",[0,300],"}\n.",[1],"popup-img-mt{height:",[0,204],";margin:",[0,38]," 0 0;width:",[0,340],"}\n.",[1],"msg-tip{height:",[0,390],";left:50%;position:absolute;top:15vh;transform:translateX(-50%);width:",[0,510],"}\n.",[1],"msg-tip-small{height:",[0,312],";top:3vh;width:",[0,408],"}\n.",[1],"tip-panel{height:100vh;position:relative;width:100%}\n",],undefined,{path:"./pepper/components/msgAuthPopup/index.wxss"});
}