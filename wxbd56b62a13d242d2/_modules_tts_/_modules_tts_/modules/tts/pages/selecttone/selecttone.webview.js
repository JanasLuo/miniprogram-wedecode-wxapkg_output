$gwx19_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_5 || [];
function gz$gwx19_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'pages-container selecttone'])
Z([3,'selecttone-list'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'toneList']])
Z([3,'id'])
Z([3,'chooseItem'])
Z([3,'selecttone-list__item'])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([[2,'==='],[[7],[3,'currTone']],[[6],[[7],[3,'item']],[3,'value']]])
Z([3,'item-radio actived'])
Z([3,'https://moss.tai.qq.com/src/mycar/tts/icon-choosed_white.png'])
Z([3,'item-bgimg'])
Z([3,'aspectFit'])
Z([[2,'+'],[1,'https://moss.tai.qq.com/src/mycar/tts/'],[[6],[[7],[3,'item']],[3,'bgActive']]])
Z([[7],[3,'showItemRadio']])
Z([3,'item-radio'])
Z([3,'setItemRadio'])
Z(z[13])
Z(z[14])
Z([[2,'+'],[1,'https://moss.tai.qq.com/src/mycar/tts/'],[[6],[[7],[3,'item']],[3,'bgName']]])
Z([3,'item-label'])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([3,'selecttone-footer'])
Z([3,'selecttone-tips'])
Z([3,'确保达到满意的效果'])
Z([3,'建议选择和录音一致的音色'])
Z([3,'gotoNextPage'])
Z([a,[3,'ui-button selecttone-button '],[[2,'?:'],[[2,'!'],[[7],[3,'currTone']]],[1,'ui-disable'],[1,'']]])
Z([3,'ui-active'])
Z([3,' 下一步 '])
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_5=true;
var x=['./modules/tts/pages/selecttone/selecttone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_5_1()
var f3E=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var c4E=_n('view')
_rz(z,c4E,'class',2,e,s,gg)
var h5E=_v()
_(c4E,h5E)
var o6E=function(o8E,c7E,l9E,gg){
var tAF=_mz(z,'view',['bindtap',7,'class',1,'data-value',2],[],o8E,c7E,gg)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,10,o8E,c7E,gg)){eBF.wxVkey=1
var bCF=_mz(z,'image',['class',11,'src',1],[],o8E,c7E,gg)
_(eBF,bCF)
var oDF=_mz(z,'image',['class',13,'mode',1,'src',2],[],o8E,c7E,gg)
_(eBF,oDF)
}
else{eBF.wxVkey=2
var xEF=_v()
_(eBF,xEF)
if(_oz(z,16,o8E,c7E,gg)){xEF.wxVkey=1
var oFF=_n('view')
_rz(z,oFF,'class',17,o8E,c7E,gg)
_(xEF,oFF)
}
var fGF=_mz(z,'image',['bindload',18,'class',1,'mode',2,'src',3],[],o8E,c7E,gg)
_(eBF,fGF)
xEF.wxXCkey=1
}
var cHF=_n('text')
_rz(z,cHF,'class',22,o8E,c7E,gg)
var hIF=_oz(z,23,o8E,c7E,gg)
_(cHF,hIF)
_(tAF,cHF)
eBF.wxXCkey=1
_(l9E,tAF)
return l9E
}
h5E.wxXCkey=2
_2z(z,5,o6E,e,s,gg,h5E,'item','index','id')
_(f3E,c4E)
var oJF=_n('view')
_rz(z,oJF,'class',24,e,s,gg)
var cKF=_n('view')
_rz(z,cKF,'class',25,e,s,gg)
var oLF=_n('text')
var lMF=_oz(z,26,e,s,gg)
_(oLF,lMF)
_(cKF,oLF)
var aNF=_n('text')
var tOF=_oz(z,27,e,s,gg)
_(aNF,tOF)
_(cKF,aNF)
_(oJF,cKF)
var ePF=_mz(z,'view',['bindtap',28,'class',1,'hoverClass',2],[],e,s,gg)
var bQF=_oz(z,31,e,s,gg)
_(ePF,bQF)
_(oJF,ePF)
_(f3E,oJF)
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/selecttone/selecttone.wxml'] = [$gwx19_XC_5, './modules/tts/pages/selecttone/selecttone.wxml'];else __wxAppCode__['modules/tts/pages/selecttone/selecttone.wxml'] = $gwx19_XC_5( './modules/tts/pages/selecttone/selecttone.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/tts/pages/selecttone/selecttone.wxss'] = setCssToHead([[2,"./modules/tts/common/ui-style.wxss"],".",[1],"pages-container{height:100%;width:",[0,750],"}\n.",[1],"selecttone{box-sizing:border-box;-webkit-flex-direction:column;flex-direction:column;padding:",[0,88]," 0 ",[0,40],"}\n.",[1],"selecttone,.",[1],"selecttone-list{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"selecttone-list{-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:wrap;flex-wrap:wrap;padding:0 ",[0,36],"}\n.",[1],"selecttone-list__item{height:",[0,119],";margin-bottom:",[0,38],";position:relative;width:calc(50% - ",[0,19],");z-index:10}\n.",[1],"selecttone-list__item .",[1],"item-bgimg{bottom:0;display:block;height:",[0,119],";left:0;position:absolute;right:0;top:0;width:100%;z-index:20}\n.",[1],"selecttone-list__item .",[1],"item-label,.",[1],"selecttone-list__item .",[1],"item-radio{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);z-index:21}\n.",[1],"selecttone-list__item .",[1],"item-radio{border:",[0,6]," solid #bac0db;border-radius:50%;box-sizing:border-box;height:",[0,36],";left:",[0,37],";width:",[0,36],"}\n.",[1],"selecttone-list__item .",[1],"actived{border:0}\n.",[1],"selecttone-list__item .",[1],"item-label{color:#fff;font-size:",[0,32],";font-weight:700;height:",[0,32],";left:",[0,103],";line-height:",[0,32],"}\n.",[1],"selecttone-list .",[1],"nop{height:100%;width:",[0,38],"}\n.",[1],"selecttone-tips{color:#999;font-size:",[0,28],";font-weight:700;line-height:",[0,40],";margin:0 auto;text-align:center}\n.",[1],"selecttone-tips wx-text{display:block}\n.",[1],"selecttone-button{display:block;margin:",[0,50]," auto 0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/tts/pages/selecttone/selecttone.wxss:1:1)",{path:"./modules/tts/pages/selecttone/selecttone.wxss"});
}