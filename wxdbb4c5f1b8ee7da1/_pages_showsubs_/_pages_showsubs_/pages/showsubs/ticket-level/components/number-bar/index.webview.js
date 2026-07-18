$gwx14_XC_139=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_139 || [];
function gz$gwx14_XC_139_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_139_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_139_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_139_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'num-block'])
Z([3,'num-limit'])
Z([3,'bold'])
Z([3,'数量'])
Z([[7],[3,'showLimit']])
Z([3,'gray-text'])
Z([3,'每单限购'])
Z([3,'num'])
Z([a,[[2,'||'],[[7],[3,'maxBuyLimitPerOrder']],[1,0]]])
Z([3,'份'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isSelectedPre']]],[[7],[3,'showLimit']]],[[7],[3,'remainingStock']]],[[2,'!='],[[7],[3,'remainingStock']],[1,'null']]],[[2,'>'],[[7],[3,'maxBuyLimitPerOrder']],[[7],[3,'remainingStock']]]])
Z(z[5])
Z([3,', 当前仅剩'])
Z(z[7])
Z([a,[[7],[3,'remainingStock']]])
Z(z[9])
Z([3,'num-select'])
Z([3,'ticket-number-select'])
Z([3,'reduceTicketNumber'])
Z([a,[3,'ticket-number-select-reduce '],[[2,'?:'],[[2,'>='],[[7],[3,'minBuyLimit']],[[7],[3,'ticketNumber']]],[1,'ticket-number-select-reduce-disabled'],[1,'']]])
Z([3,'ticket-number-select-amount'])
Z([a,[[7],[3,'ticketNumber']],z[9]])
Z([3,'addTicketNumber'])
Z([a,[3,'ticket-number-select-add '],[[2,'?:'],[[2,'>='],[[7],[3,'ticketNumber']],[[2,'?:'],[[7],[3,'isSelectedPre']],[[7],[3,'maxBuyLimitPerOrder']],[[7],[3,'maxBuyLimit']]]],[1,'ticket-number-select-add-disabled'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_139_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_139_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_139=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_139=true;
var x=['./pages/showsubs/ticket-level/components/number-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_139_1()
var tAVF=_n('view')
_rz(z,tAVF,'class',0,e,s,gg)
var eBVF=_n('view')
_rz(z,eBVF,'class',1,e,s,gg)
var xEVF=_n('text')
_rz(z,xEVF,'class',2,e,s,gg)
var oFVF=_oz(z,3,e,s,gg)
_(xEVF,oFVF)
_(eBVF,xEVF)
var bCVF=_v()
_(eBVF,bCVF)
if(_oz(z,4,e,s,gg)){bCVF.wxVkey=1
var fGVF=_n('view')
_rz(z,fGVF,'class',5,e,s,gg)
var cHVF=_oz(z,6,e,s,gg)
_(fGVF,cHVF)
var hIVF=_n('text')
_rz(z,hIVF,'class',7,e,s,gg)
var oJVF=_oz(z,8,e,s,gg)
_(hIVF,oJVF)
_(fGVF,hIVF)
var cKVF=_oz(z,9,e,s,gg)
_(fGVF,cKVF)
_(bCVF,fGVF)
}
var oDVF=_v()
_(eBVF,oDVF)
if(_oz(z,10,e,s,gg)){oDVF.wxVkey=1
var oLVF=_n('view')
_rz(z,oLVF,'class',11,e,s,gg)
var lMVF=_oz(z,12,e,s,gg)
_(oLVF,lMVF)
var aNVF=_n('text')
_rz(z,aNVF,'class',13,e,s,gg)
var tOVF=_oz(z,14,e,s,gg)
_(aNVF,tOVF)
_(oLVF,aNVF)
var ePVF=_oz(z,15,e,s,gg)
_(oLVF,ePVF)
_(oDVF,oLVF)
}
bCVF.wxXCkey=1
oDVF.wxXCkey=1
_(tAVF,eBVF)
var bQVF=_n('view')
_rz(z,bQVF,'class',16,e,s,gg)
var oRVF=_n('view')
_rz(z,oRVF,'class',17,e,s,gg)
var xSVF=_mz(z,'view',['bind:tap',18,'class',1],[],e,s,gg)
_(oRVF,xSVF)
var oTVF=_n('view')
_rz(z,oTVF,'class',20,e,s,gg)
var fUVF=_oz(z,21,e,s,gg)
_(oTVF,fUVF)
_(oRVF,oTVF)
var cVVF=_mz(z,'view',['bind:tap',22,'class',1],[],e,s,gg)
_(oRVF,cVVF)
_(bQVF,oRVF)
_(tAVF,bQVF)
_(r,tAVF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_139";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_139();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/ticket-level/components/number-bar/index.wxml'] = [$gwx14_XC_139, './pages/showsubs/ticket-level/components/number-bar/index.wxml'];else __wxAppCode__['pages/showsubs/ticket-level/components/number-bar/index.wxml'] = $gwx14_XC_139( './pages/showsubs/ticket-level/components/number-bar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/showsubs/ticket-level/components/number-bar/index.wxss'] = setCssToHead([".",[1],"num-block{-webkit-align-items:center;align-items:center;background:#fff;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,100],";-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,40],";position:relative;width:100vw}\n.",[1],"num-block::after{background:rgba(0,0,0,.08);bottom:0;content:\x22\x22;height:",[0,2],";left:0;position:absolute;-webkit-transform:scaleY(.5);transform:scaleY(.5);-webkit-transform-origin:center;transform-origin:center;width:100%}\n.",[1],"num-block .",[1],"num-limit .",[1],"bold{color:#333;font-size:",[0,28],";font-weight:700;padding-right:",[0,24],"}\n.",[1],"num-block .",[1],"num-limit .",[1],"gray-text{color:#999;display:inline-block;font-size:",[0,24],"}\n.",[1],"num-block .",[1],"num-limit .",[1],"gray-text .",[1],"num{padding:0 ",[0,8],"}\n.",[1],"ticket-number-select{display:-webkit-flex;display:flex;text-align:center}\n.",[1],"ticket-number-select .",[1],"ticket-number-select-reduce{background:url(https://obj.pipi.cn/festatic/common/media/1647920044697-reduce%403x.png)no-repeat 50%;background-size:100%;height:",[0,64],";width:",[0,64],"}\n.",[1],"ticket-number-select .",[1],"ticket-number-select-reduce.",[1],"ticket-number-select-reduce-disabled{background:url(https://obj.pipi.cn/festatic/common/media/1647920041271-reduce_disabled%403x.png)no-repeat 50%;background-size:100%}\n.",[1],"ticket-number-select .",[1],"ticket-number-select-add{background:url(https://obj.pipi.cn/festatic/common/media/1646733337394-add%403x.png)no-repeat 50%;background-size:100%;height:",[0,64],";width:",[0,64],"}\n.",[1],"ticket-number-select .",[1],"ticket-number-select-add.",[1],"ticket-number-select-add-disabled{background:url(https://obj.pipi.cn/festatic/common/media/1646733351637-add_disabled%403x.png)no-repeat 50%;background-size:100%}\n.",[1],"ticket-number-select .",[1],"ticket-number-select-amount{-webkit-align-items:center;align-items:center;color:#333;display:-webkit-flex;display:flex;font-size:",[0,28],";-webkit-justify-content:center;justify-content:center;padding:0 ",[0,24],"}\n",],undefined,{path:"./pages/showsubs/ticket-level/components/number-bar/index.wxss"});
}