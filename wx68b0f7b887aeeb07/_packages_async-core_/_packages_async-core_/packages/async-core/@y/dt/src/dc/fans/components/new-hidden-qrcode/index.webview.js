$gwx61_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_32 || [];
function gz$gwx61_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dc-fans'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'opt']],[3,'subType']],[1,'1']],[[2,'!'],[[7],[3,'isJumpH5']]]])
Z([3,'_p'])
Z([[2,'||'],[[7],[3,'businessId']],[1,'']])
Z([[8],'contact',[[8],'en',[1,'handleContact']]])
Z([[2,'!'],[[7],[3,'sessionFrom']]])
Z([3,'contact'])
Z([[7],[3,'msgImg']])
Z([[7],[3,'messagePath']])
Z([1,''])
Z([[2,'||'],[[7],[3,'sessionFrom']],[1,'']])
Z([1,true])
Z([[7],[3,'_opt']])
Z([3,'_tic'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'opt']],[3,'subType']],[1,'1']],[[7],[3,'isJumpH5']]])
Z(z[2])
Z([[8],'tap',[[8],'en',[1,'handleClick']]])
Z(z[12])
Z(z[13])
Z([[2,'&&'],[[7],[3,'canIUse']],[[6],[[7],[3,'opt']],[3,'isWeappSupport']]])
Z([[7],[3,'containerStyle']])
Z(z[13])
Z(z[2])
Z([[8],'error',[[8],'en',[1,'handleOfficialAccountLoadError']]])
Z([[2,'&&'],[[6],[[7],[3,'opt']],[3,'isWeappContactSupport']],[[7],[3,'publicNumberPath']]])
Z(z[13])
Z(z[2])
Z([[8],'tap',[[8],'en',[1,'handleJumpPublic']]])
Z(z[12])
Z(z[13])
Z([[7],[3,'shopInfo']])
Z([[2,'&&'],[[6],[[7],[3,'opt']],[3,'isWeappContactSupport']],[[2,'!'],[[7],[3,'publicNumberPath']]]])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[30])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_32=true;
var x=['./packages/async-core/@y/dt/src/dc/fans/components/new-hidden-qrcode/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_32_1()
var x1S=_n('view')
_rz(z,x1S,'class',0,e,s,gg)
var o2S=_v()
_(x1S,o2S)
if(_oz(z,1,e,s,gg)){o2S.wxVkey=1
var f3S=_mz(z,'button',['bind:contact',2,'businessId',1,'data-t',2,'disabled',3,'openType',4,'sendMessageImg',5,'sendMessagePath',6,'sendMessageTitle',7,'sessionFrom',8,'showMessageCard',9],[],e,s,gg)
var c4S=_mz(z,'a',['_opt',12,'bind:_init',1],[],e,s,gg)
_(f3S,c4S)
_(o2S,f3S)
}
else if(_oz(z,14,e,s,gg)){o2S.wxVkey=2
var h5S=_mz(z,'view',['bind:tap',15,'data-t',1],[],e,s,gg)
var o6S=_mz(z,'a',['_opt',17,'bind:_init',1],[],e,s,gg)
_(h5S,o6S)
_(o2S,h5S)
}
else if(_oz(z,19,e,s,gg)){o2S.wxVkey=3
var c7S=_n('view')
_rz(z,c7S,'style',20,e,s,gg)
var o8S=_mz(z,'official-account',['bind:_init',21,'bind:error',1,'data-t',2],[],e,s,gg)
_(c7S,o8S)
_(o2S,c7S)
}
else if(_oz(z,24,e,s,gg)){o2S.wxVkey=4
var l9S=_mz(z,'div',['bind:_init',25,'bind:tap',1,'data-t',2],[],e,s,gg)
var a0S=_mz(z,'b',['_opt',28,'bind:_init',1,'shopInfo',2],[],e,s,gg)
_(l9S,a0S)
_(o2S,l9S)
}
else if(_oz(z,31,e,s,gg)){o2S.wxVkey=5
var tAT=_mz(z,'button',['bind:contact',32,'businessId',1,'data-t',2,'disabled',3,'openType',4,'sendMessageImg',5,'sendMessagePath',6,'sendMessageTitle',7,'sessionFrom',8,'showMessageCard',9],[],e,s,gg)
var eBT=_mz(z,'b',['_opt',42,'bind:_init',1,'shopInfo',2],[],e,s,gg)
_(tAT,eBT)
_(o2S,tAT)
}
o2S.wxXCkey=1
o2S.wxXCkey=3
o2S.wxXCkey=3
o2S.wxXCkey=3
o2S.wxXCkey=3
_(r,x1S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/fans/components/new-hidden-qrcode/index.wxml'] = [$gwx61_XC_32, './packages/async-core/@y/dt/src/dc/fans/components/new-hidden-qrcode/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/fans/components/new-hidden-qrcode/index.wxml'] = $gwx61_XC_32( './packages/async-core/@y/dt/src/dc/fans/components/new-hidden-qrcode/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/async-core/@y/dt/src/dc/fans/components/new-hidden-qrcode/index.wxss'] = setCssToHead([".",[1],"dc-fans{position:relative}\n.",[1],"dc-fans wx-button{display:block;border-radius:0;margin:0;padding:0}\n.",[1],"dc-fans wx-button:after{border:none}\n.",[1],"group,.",[1],"official{padding:0 16px;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;height:72px}\n.",[1],"group .",[1],"logo{border-radius:8px}\n.",[1],"official .",[1],"default{border:1px solid #f4f4f4;border-radius:50%;overflow:hidden}\n.",[1],"official .",[1],"left{position:relative}\n.",[1],"official .",[1],"icon{position:absolute;width:16px;height:16px;bottom:0;left:35px}\n.",[1],"left{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;overflow:hidden}\n.",[1],"left .",[1],"logo{display:block;width:48px;height:48px}\n.",[1],"left .",[1],"cnt{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:space-evenly;justify-content:space-evenly;-webkit-align-items:flex-start;align-items:flex-start;-webkit-flex:1;flex:1;overflow:hidden;margin-left:10px}\n.",[1],"left .",[1],"title{font-size:14px;line-height:24px;text-align:left;color:#323233;font-weight:500}\n.",[1],"left .",[1],"desc{text-align:left;color:#969799;font-size:12px;line-height:18px}\n.",[1],"left .",[1],"desc,.",[1],"left .",[1],"title{width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.",[1],"left .",[1],"tag{position:absolute;left:10px;top:5px;color:#b3b3b3;font-size:8px;line-height:8px}\n.",[1],"right .",[1],"btn{width:64px;display:block;height:32px;font-size:12px;border-radius:16px;line-height:32px;text-align:center;color:var(--main-text,#fff);background-color:var(--main-bg,#a8865d)}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/async-core/@y/dt/src/dc/fans/components/new-hidden-qrcode/index.wxss:1:102)",{path:"./packages/async-core/@y/dt/src/dc/fans/components/new-hidden-qrcode/index.wxss"});
}