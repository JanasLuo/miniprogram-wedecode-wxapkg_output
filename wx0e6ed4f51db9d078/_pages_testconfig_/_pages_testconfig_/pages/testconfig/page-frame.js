var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/testconfig/testconfig',{"navigationBarTitleText":"测试功能页","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("pages/testconfig/chunk_0",["pages/testconfig/testconfig"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx1();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/testconfig/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/testconfig/');$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'user-info'])
Z([3,'content'])
Z([3,'小程序版本：'])
Z([a,[[6],[[7],[3,'envVersionMap']],[[7],[3,'envVersion']]]])
Z([3,'登录态：'])
Z([a,[[7],[3,'isLogin']]])
Z([3,'copyToClipboard'])
Z([[7],[3,'clientID']])
Z([3,'clientID: '])
Z([a,[[7],[3,'clientID']]])
Z(z[7])
Z([[7],[3,'openid']])
Z([3,'openid: '])
Z([a,[[7],[3,'openid']]])
Z(z[7])
Z([[7],[3,'vid']])
Z([3,'vid: '])
Z([a,[[7],[3,'vid']]])
Z(z[7])
Z([[7],[3,'magnetUrl']])
Z([3,'magnetUrl: '])
Z([a,[[7],[3,'magnetUrl']]])
Z([3,'notes'])
Z([3,'* 长按文字可复制相应的值'])
Z([3,'features'])
Z([3,'feature-item'])
Z([3,'clickView'])
Z([3,'是否打开调试 (vConsole)'])
Z([3,'debugModeChange'])
Z([[7],[3,'debugMode']])
Z(z[26])
Z(z[27])
Z([3,'是否打开 Magnet 模式'])
Z([3,'magnetSwitchChange'])
Z([[7],[3,'enableMagnet']])
Z([3,'handleScanCode'])
Z([3,'feature-item arrow'])
Z(z[27])
Z([3,'扫码（也可用于打开 Magnet 调试）'])
Z([3,'handleShowModal'])
Z(z[37])
Z([3,'showEnvSelector'])
Z(z[27])
Z([3,'切换网络环境（当前 '])
Z([3,'highlight'])
Z([a,[[6],[[7],[3,'envTextMap']],[[7],[3,'env']]]])
Z([3,'）'])
Z([3,'feature-item  local-navigate'])
Z(z[27])
Z([3,'设置网络子环境'])
Z([3,'handleInputChange'])
Z([3,'url-input'])
Z([3,'inputSubEnv'])
Z([[2,'-'],[1,1]])
Z([3,'请填入期望设置的 网络子环境'])
Z([[7],[3,'inputSubEnv']])
Z([3,'btn-wrapper'])
Z([3,'clearInput'])
Z([3,'btn-item'])
Z(z[53])
Z([3,'清空输入框内的值'])
Z([3,'modifySubEnv'])
Z(z[59])
Z([3,'修改网络子环境'])
Z(z[40])
Z(z[37])
Z([3,'showCanarySelector'])
Z(z[27])
Z([3,'访问堡垒'])
Z([3,'feature-item hotel'])
Z(z[27])
Z([3,'酒店堡垒/镜像测试'])
Z([3,'hotelBastionChange'])
Z([3,'radio-group'])
Z([[7],[3,'itemsHotelBastion']])
Z([3,'radio'])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([a,[[6],[[7],[3,'item']],[3,'name']],[3,'\n                ']])
Z(z[70])
Z(z[27])
Z([3,'请求加密/解密'])
Z([3,'hotelEncodeReqChange'])
Z(z[74])
Z([[7],[3,'itemsHotelEncodeReq']])
Z(z[76])
Z(z[77])
Z(z[78])
Z([a,z[79][1],z[79][2]])
Z([3,'feature-item hotel mars-change'])
Z(z[27])
Z([3,'酒店fws环境的请求转发到mars'])
Z([3,'handleHotelMarsChange'])
Z(z[74])
Z([[7],[3,'itemsHotelMars']])
Z(z[76])
Z(z[77])
Z(z[78])
Z([a,z[79][1],z[79][2]])
Z([3,'feature-item bus'])
Z(z[27])
Z([3,'汽车票堡垒测试'])
Z([3,'busHeaderChange'])
Z(z[74])
Z([[7],[3,'itemBusHeader']])
Z(z[76])
Z(z[77])
Z(z[78])
Z([a,z[79][1],z[79][2]])
Z([3,'feature-item local-navigate'])
Z(z[27])
Z([3,'跳转当前小程序的原生页'])
Z(z[51])
Z(z[52])
Z([3,'navPagePath'])
Z([3,'wechatUrl'])
Z(z[54])
Z([3,'输入小程序页面地址'])
Z([[7],[3,'navPagePath']])
Z(z[57])
Z([3,'handleNavigate'])
Z(z[59])
Z([3,'navPage'])
Z([3,'navigateTo'])
Z(z[121])
Z(z[59])
Z([3,'rediPage'])
Z([3,'redirectTo'])
Z(z[121])
Z(z[59])
Z([3,'switchPage'])
Z([3,'switchTab'])
Z(z[40])
Z(z[37])
Z([3,'showNavH5Toast'])
Z(z[27])
Z([3,'跳转小程序内嵌 h5'])
Z(z[40])
Z(z[37])
Z([3,'showNavMiniappToast'])
Z(z[27])
Z([3,'跳转其他小程序'])
Z(z[40])
Z(z[37])
Z([3,'showStorageToast'])
Z(z[27])
Z([a,[3,'设置本地缓存('],[[6],[[7],[3,'storageInfo']],[3,'currentSize']],[3,'KB/'],[[6],[[7],[3,'storageInfo']],[3,'limitSize']],[3,'KB)']])
Z(z[48])
Z(z[27])
Z([3,'设置 clientID'])
Z(z[51])
Z(z[52])
Z([3,'inputCid'])
Z(z[54])
Z([3,'请填入期望设置的 clientID 值'])
Z([[7],[3,'inputCid']])
Z(z[57])
Z(z[58])
Z(z[59])
Z(z[153])
Z(z[61])
Z([3,'modifyClientID'])
Z(z[59])
Z([3,'修改 clientID'])
Z(z[40])
Z(z[37])
Z([3,'showSystemInfo'])
Z(z[27])
Z([3,'系统信息'])
Z([3,'doc'])
Z([3,'小程序开发文档 短链接：minidoc/'])
Z([[7],[3,'showMask']])
Z([3,'handleHideMask'])
Z([3,'true'])
Z([3,'mask'])
Z([[2,'&&'],[[7],[3,'showEnvSelector']],[[7],[3,'showMask']]])
Z([3,'env pop-bottom'])
Z([3,'selectGlobalEnv'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'env']],[1,'prd']],[1,'highlight'],[1,'']])
Z([3,'prd'])
Z([3,'生产'])
Z(z[178])
Z([[2,'?:'],[[2,'==='],[[7],[3,'env']],[1,'uat']],[1,'highlight'],[1,'']])
Z([3,'uat'])
Z([3,'UAT'])
Z(z[178])
Z([[2,'?:'],[[2,'==='],[[7],[3,'env']],[1,'fat']],[1,'highlight'],[1,'']])
Z([3,'fat'])
Z([3,'FAT'])
Z([[2,'&&'],[[7],[3,'showCanarySelector']],[[7],[3,'showMask']]])
Z(z[177])
Z([3,'selectCanary'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'useCanary']]],[1,'highlight'],[1,'']])
Z([1,false])
Z([3,'不使用堡垒'])
Z(z[192])
Z([[2,'?:'],[[2,'==='],[[7],[3,'useCanary']],[1,'LATEST']],[1,'highlight'],[1,'']])
Z([3,'LATEST'])
Z([3,'最近一次发布的IDC'])
Z(z[192])
Z([[2,'?:'],[[2,'==='],[[7],[3,'useCanary']],[1,'SHAOY']],[1,'highlight'],[1,'']])
Z([3,'SHAOY'])
Z([3,'上海欧阳'])
Z(z[192])
Z([[2,'?:'],[[2,'==='],[[7],[3,'useCanary']],[1,'SHARB']],[1,'highlight'],[1,'']])
Z([3,'SHARB'])
Z([3,'上海日阪'])
Z(z[192])
Z([[2,'?:'],[[2,'==='],[[7],[3,'useCanary']],[1,'SHAXY']],[1,'highlight'],[1,'']])
Z([3,'SHAXY'])
Z([3,'上海新源'])
Z(z[192])
Z([[2,'?:'],[[2,'==='],[[7],[3,'useCanary']],[1,'NTGXH']],[1,'highlight'],[1,'']])
Z([3,'NTGXH'])
Z([3,'南通'])
Z([[2,'&&'],[[7],[3,'showNavH5Toast']],[[7],[3,'showMask']]])
Z([3,'nav-h5 pop-bottom'])
Z(z[51])
Z([3,'h5url'])
Z(z[54])
Z([3,'输入H5地址'])
Z([[7],[3,'h5url']])
Z([3,'是否必须登录'])
Z([3,'handleNeedLogin'])
Z([[7],[3,'needLogin']])
Z([3,'flex-direction: column;'])
Z([3,'如需使用WebSocket通讯，请填写 source :'])
Z(z[51])
Z([3,'needSocket'])
Z(z[54])
Z([3,'输入 source'])
Z([3,'width:100%'])
Z([[7],[3,'needSocket']])
Z([3,'res-wrapper'])
Z([3,'最终跳转的地址：'])
Z([a,[[7],[3,'h5urlPagePath']]])
Z(z[57])
Z(z[121])
Z(z[59])
Z([3,'navToH5url'])
Z(z[137])
Z([[2,'&&'],[[7],[3,'showNavMiniappToast']],[[7],[3,'showMask']]])
Z([3,'nav-miniapp pop-bottom'])
Z(z[51])
Z([3,'miniappId'])
Z(z[54])
Z([3,'输入小程序AppId'])
Z([[7],[3,'miniappId']])
Z(z[51])
Z([3,'miniappPagePath'])
Z(z[54])
Z(z[118])
Z([[7],[3,'miniappPagePath']])
Z(z[57])
Z(z[121])
Z(z[59])
Z([3,'navToMiniappRelease'])
Z([3,'线上版'])
Z(z[121])
Z(z[59])
Z([3,'navToMiniappTrial'])
Z([3,'体验版'])
Z(z[121])
Z(z[59])
Z([3,'navToMiniappDev'])
Z([3,'开发版'])
Z([[2,'&&'],[[7],[3,'showStorageToast']],[[7],[3,'showMask']]])
Z([3,'storage pop-bottom'])
Z([3,'input-section'])
Z(z[51])
Z([3,'storageKey'])
Z(z[54])
Z([3,'要查看的本地缓存keyName'])
Z([[7],[3,'storageKey']])
Z([3,'getStorageSync'])
Z(z[59])
Z([3,'查询'])
Z(z[7])
Z(z[234])
Z([[7],[3,'currentStorageValue']])
Z([a,[[7],[3,'currentStorageValue']]])
Z([3,'input-section storage-set'])
Z(z[51])
Z([3,'storageValue'])
Z(z[54])
Z([3,'要修改的本地缓存keyValue'])
Z([[7],[3,'storageValue']])
Z([3,'storage-btn'])
Z([3,'handleSetStore'])
Z(z[59])
Z([3,'修改'])
Z([3,'handleToggleParse'])
Z([a,[3,'btn-item '],[[2,'?:'],[[7],[3,'storageNeedParse']],[1,'storage-btn-active'],[1,'storage-btn-gray']]])
Z([3,'是否转换成对象'])
Z([[2,'&&'],[[7],[3,'showSystemInfo']],[[7],[3,'showMask']]])
Z([3,'pop-bottom'])
Z([3,'env'])
Z([3,'设备品牌：'])
Z([a,[[6],[[7],[3,'systemInfo']],[3,'brand']]])
Z([3,'设备型号：'])
Z([a,[[6],[[7],[3,'systemInfo']],[3,'model']]])
Z([3,'微信版本号：'])
Z([a,[[6],[[7],[3,'systemInfo']],[3,'version']]])
Z([3,'操作系统及版本：'])
Z([a,[[6],[[7],[3,'systemInfo']],[3,'system']]])
Z([3,'客户端平台：'])
Z([a,[[6],[[7],[3,'systemInfo']],[3,'platform']]])
Z([3,'客户端基础库版本：'])
Z([a,[[6],[[7],[3,'systemInfo']],[3,'SDKVersion']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./pages/testconfig/testconfig.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var cI=_n('view')
_rz(z,cI,'class',0,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',1,e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',2,e,s,gg)
var aL=_n('view')
var tM=_n('text')
var eN=_oz(z,3,e,s,gg)
_(tM,eN)
_(aL,tM)
var bO=_oz(z,4,e,s,gg)
_(aL,bO)
_(lK,aL)
var oP=_n('view')
var xQ=_n('text')
var oR=_oz(z,5,e,s,gg)
_(xQ,oR)
_(oP,xQ)
var fS=_oz(z,6,e,s,gg)
_(oP,fS)
_(lK,oP)
var cT=_mz(z,'view',['bindlongpress',7,'data-value',1],[],e,s,gg)
var hU=_n('text')
var oV=_oz(z,9,e,s,gg)
_(hU,oV)
_(cT,hU)
var cW=_oz(z,10,e,s,gg)
_(cT,cW)
_(lK,cT)
var oX=_mz(z,'view',['bindlongpress',11,'data-value',1],[],e,s,gg)
var lY=_n('text')
var aZ=_oz(z,13,e,s,gg)
_(lY,aZ)
_(oX,lY)
var t1=_oz(z,14,e,s,gg)
_(oX,t1)
_(lK,oX)
var e2=_mz(z,'view',['bindlongpress',15,'data-value',1],[],e,s,gg)
var b3=_n('text')
var o4=_oz(z,17,e,s,gg)
_(b3,o4)
_(e2,b3)
var x5=_oz(z,18,e,s,gg)
_(e2,x5)
_(lK,e2)
var o6=_mz(z,'view',['bindlongpress',19,'data-value',1],[],e,s,gg)
var f7=_n('text')
var c8=_oz(z,21,e,s,gg)
_(f7,c8)
_(o6,f7)
var h9=_oz(z,22,e,s,gg)
_(o6,h9)
_(lK,o6)
_(oJ,lK)
var o0=_n('view')
_rz(z,o0,'class',23,e,s,gg)
var cAB=_oz(z,24,e,s,gg)
_(o0,cAB)
_(oJ,o0)
_(cI,oJ)
var oBB=_n('view')
_rz(z,oBB,'class',25,e,s,gg)
var lCB=_mz(z,'view',['class',26,'hoverClass',1],[],e,s,gg)
var aDB=_n('text')
var tEB=_oz(z,28,e,s,gg)
_(aDB,tEB)
_(lCB,aDB)
var eFB=_mz(z,'switch',['bindchange',29,'checked',1],[],e,s,gg)
_(lCB,eFB)
_(oBB,lCB)
var bGB=_mz(z,'view',['class',31,'hoverClass',1],[],e,s,gg)
var oHB=_n('text')
var xIB=_oz(z,33,e,s,gg)
_(oHB,xIB)
_(bGB,oHB)
var oJB=_mz(z,'switch',['bindchange',34,'checked',1],[],e,s,gg)
_(bGB,oJB)
_(oBB,bGB)
var fKB=_mz(z,'view',['bindtap',36,'class',1,'hoverClass',2],[],e,s,gg)
var cLB=_n('text')
var hMB=_oz(z,39,e,s,gg)
_(cLB,hMB)
_(fKB,cLB)
_(oBB,fKB)
var oNB=_mz(z,'view',['bindtap',40,'class',1,'data-key',2,'hoverClass',3],[],e,s,gg)
var cOB=_n('text')
var oPB=_oz(z,44,e,s,gg)
_(cOB,oPB)
var lQB=_n('text')
_rz(z,lQB,'class',45,e,s,gg)
var aRB=_oz(z,46,e,s,gg)
_(lQB,aRB)
_(cOB,lQB)
var tSB=_oz(z,47,e,s,gg)
_(cOB,tSB)
_(oNB,cOB)
_(oBB,oNB)
var eTB=_mz(z,'view',['class',48,'hoverClass',1],[],e,s,gg)
var bUB=_n('text')
var oVB=_oz(z,50,e,s,gg)
_(bUB,oVB)
_(eTB,bUB)
var xWB=_mz(z,'input',['bindinput',51,'class',1,'data-key',2,'maxlength',3,'placeholder',4,'value',5],[],e,s,gg)
_(eTB,xWB)
var oXB=_n('view')
_rz(z,oXB,'class',57,e,s,gg)
var fYB=_mz(z,'view',['bindtap',58,'class',1,'data-key',2],[],e,s,gg)
var cZB=_oz(z,61,e,s,gg)
_(fYB,cZB)
_(oXB,fYB)
var h1B=_mz(z,'view',['bindtap',62,'class',1],[],e,s,gg)
var o2B=_oz(z,64,e,s,gg)
_(h1B,o2B)
_(oXB,h1B)
_(eTB,oXB)
_(oBB,eTB)
var c3B=_mz(z,'view',['bindtap',65,'class',1,'data-key',2,'hoverClass',3],[],e,s,gg)
var o4B=_n('text')
var l5B=_oz(z,69,e,s,gg)
_(o4B,l5B)
_(c3B,o4B)
_(oBB,c3B)
var a6B=_mz(z,'view',['class',70,'hoverClass',1],[],e,s,gg)
var t7B=_n('text')
var e8B=_oz(z,72,e,s,gg)
_(t7B,e8B)
_(a6B,t7B)
var b9B=_mz(z,'radio-group',['bindchange',73,'class',1],[],e,s,gg)
var o0B=_v()
_(b9B,o0B)
var xAC=function(fCC,oBC,cDC,gg){
var oFC=_n('label')
_rz(z,oFC,'class',76,fCC,oBC,gg)
var cGC=_mz(z,'radio',['checked',77,'value',1],[],fCC,oBC,gg)
_(oFC,cGC)
var oHC=_oz(z,79,fCC,oBC,gg)
_(oFC,oHC)
_(cDC,oFC)
return cDC
}
o0B.wxXCkey=2
_2z(z,75,xAC,e,s,gg,o0B,'item','index','')
_(a6B,b9B)
_(oBB,a6B)
var lIC=_mz(z,'view',['class',80,'hoverClass',1],[],e,s,gg)
var aJC=_n('text')
var tKC=_oz(z,82,e,s,gg)
_(aJC,tKC)
_(lIC,aJC)
var eLC=_mz(z,'radio-group',['bindchange',83,'class',1],[],e,s,gg)
var bMC=_v()
_(eLC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_n('label')
_rz(z,hSC,'class',86,oPC,xOC,gg)
var oTC=_mz(z,'radio',['checked',87,'value',1],[],oPC,xOC,gg)
_(hSC,oTC)
var cUC=_oz(z,89,oPC,xOC,gg)
_(hSC,cUC)
_(fQC,hSC)
return fQC
}
bMC.wxXCkey=2
_2z(z,85,oNC,e,s,gg,bMC,'item','index','')
_(lIC,eLC)
_(oBB,lIC)
var oVC=_mz(z,'view',['class',90,'hoverClass',1],[],e,s,gg)
var lWC=_n('text')
var aXC=_oz(z,92,e,s,gg)
_(lWC,aXC)
_(oVC,lWC)
var tYC=_mz(z,'radio-group',['bindchange',93,'class',1],[],e,s,gg)
var eZC=_v()
_(tYC,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_n('label')
_rz(z,c6C,'class',96,x3C,o2C,gg)
var h7C=_mz(z,'radio',['checked',97,'value',1],[],x3C,o2C,gg)
_(c6C,h7C)
var o8C=_oz(z,99,x3C,o2C,gg)
_(c6C,o8C)
_(o4C,c6C)
return o4C
}
eZC.wxXCkey=2
_2z(z,95,b1C,e,s,gg,eZC,'item','index','')
_(oVC,tYC)
_(oBB,oVC)
var c9C=_mz(z,'view',['class',100,'hoverClass',1],[],e,s,gg)
var o0C=_n('text')
var lAD=_oz(z,102,e,s,gg)
_(o0C,lAD)
_(c9C,o0C)
var aBD=_mz(z,'radio-group',['bindchange',103,'class',1],[],e,s,gg)
var tCD=_v()
_(aBD,tCD)
var eDD=function(oFD,bED,xGD,gg){
var fID=_n('label')
_rz(z,fID,'class',106,oFD,bED,gg)
var cJD=_mz(z,'radio',['checked',107,'value',1],[],oFD,bED,gg)
_(fID,cJD)
var hKD=_oz(z,109,oFD,bED,gg)
_(fID,hKD)
_(xGD,fID)
return xGD
}
tCD.wxXCkey=2
_2z(z,105,eDD,e,s,gg,tCD,'item','index','')
_(c9C,aBD)
_(oBB,c9C)
var oLD=_mz(z,'view',['class',110,'hoverClass',1],[],e,s,gg)
var cMD=_n('text')
var oND=_oz(z,112,e,s,gg)
_(cMD,oND)
_(oLD,cMD)
var lOD=_mz(z,'input',['bindinput',113,'class',1,'data-key',2,'id',3,'maxlength',4,'placeholder',5,'value',6],[],e,s,gg)
_(oLD,lOD)
var aPD=_n('view')
_rz(z,aPD,'class',120,e,s,gg)
var tQD=_mz(z,'view',['bindtap',121,'class',1,'data-type',2],[],e,s,gg)
var eRD=_oz(z,124,e,s,gg)
_(tQD,eRD)
_(aPD,tQD)
var bSD=_mz(z,'view',['bindtap',125,'class',1,'data-type',2],[],e,s,gg)
var oTD=_oz(z,128,e,s,gg)
_(bSD,oTD)
_(aPD,bSD)
var xUD=_mz(z,'view',['bindtap',129,'class',1,'data-type',2],[],e,s,gg)
var oVD=_oz(z,132,e,s,gg)
_(xUD,oVD)
_(aPD,xUD)
_(oLD,aPD)
_(oBB,oLD)
var fWD=_mz(z,'view',['bindtap',133,'class',1,'data-key',2,'hoverClass',3],[],e,s,gg)
var cXD=_n('text')
var hYD=_oz(z,137,e,s,gg)
_(cXD,hYD)
_(fWD,cXD)
_(oBB,fWD)
var oZD=_mz(z,'view',['bindtap',138,'class',1,'data-key',2,'hoverClass',3],[],e,s,gg)
var c1D=_n('text')
var o2D=_oz(z,142,e,s,gg)
_(c1D,o2D)
_(oZD,c1D)
_(oBB,oZD)
var l3D=_mz(z,'view',['bindtap',143,'class',1,'data-key',2,'hoverClass',3],[],e,s,gg)
var a4D=_n('text')
var t5D=_oz(z,147,e,s,gg)
_(a4D,t5D)
_(l3D,a4D)
_(oBB,l3D)
var e6D=_mz(z,'view',['class',148,'hoverClass',1],[],e,s,gg)
var b7D=_n('text')
var o8D=_oz(z,150,e,s,gg)
_(b7D,o8D)
_(e6D,b7D)
var x9D=_mz(z,'input',['bindinput',151,'class',1,'data-key',2,'maxlength',3,'placeholder',4,'value',5],[],e,s,gg)
_(e6D,x9D)
var o0D=_n('view')
_rz(z,o0D,'class',157,e,s,gg)
var fAE=_mz(z,'view',['bindtap',158,'class',1,'data-key',2],[],e,s,gg)
var cBE=_oz(z,161,e,s,gg)
_(fAE,cBE)
_(o0D,fAE)
var hCE=_mz(z,'view',['bindtap',162,'class',1],[],e,s,gg)
var oDE=_oz(z,164,e,s,gg)
_(hCE,oDE)
_(o0D,hCE)
_(e6D,o0D)
_(oBB,e6D)
var cEE=_mz(z,'view',['bindtap',165,'class',1,'data-key',2,'hoverClass',3],[],e,s,gg)
var oFE=_n('text')
var lGE=_oz(z,169,e,s,gg)
_(oFE,lGE)
_(cEE,oFE)
_(oBB,cEE)
_(cI,oBB)
_(r,cI)
var aHE=_n('view')
_rz(z,aHE,'class',170,e,s,gg)
var tIE=_oz(z,171,e,s,gg)
_(aHE,tIE)
_(r,aHE)
var oB=_v()
_(r,oB)
if(_oz(z,172,e,s,gg)){oB.wxVkey=1
var eJE=_mz(z,'view',['bindtap',173,'catchtouchmove',1,'class',2],[],e,s,gg)
_(oB,eJE)
}
var xC=_v()
_(r,xC)
if(_oz(z,176,e,s,gg)){xC.wxVkey=1
var bKE=_n('view')
_rz(z,bKE,'class',177,e,s,gg)
var oLE=_mz(z,'view',['bindtap',178,'class',1,'data-type',2],[],e,s,gg)
var xME=_oz(z,181,e,s,gg)
_(oLE,xME)
_(bKE,oLE)
var oNE=_mz(z,'view',['bindtap',182,'class',1,'data-type',2],[],e,s,gg)
var fOE=_oz(z,185,e,s,gg)
_(oNE,fOE)
_(bKE,oNE)
var cPE=_mz(z,'view',['bindtap',186,'class',1,'data-type',2],[],e,s,gg)
var hQE=_oz(z,189,e,s,gg)
_(cPE,hQE)
_(bKE,cPE)
_(xC,bKE)
}
var oD=_v()
_(r,oD)
if(_oz(z,190,e,s,gg)){oD.wxVkey=1
var oRE=_n('view')
_rz(z,oRE,'class',191,e,s,gg)
var cSE=_mz(z,'view',['bindtap',192,'class',1,'data-value',2],[],e,s,gg)
var oTE=_oz(z,195,e,s,gg)
_(cSE,oTE)
_(oRE,cSE)
var lUE=_mz(z,'view',['bindtap',196,'class',1,'data-value',2],[],e,s,gg)
var aVE=_oz(z,199,e,s,gg)
_(lUE,aVE)
_(oRE,lUE)
var tWE=_mz(z,'view',['bindtap',200,'class',1,'data-value',2],[],e,s,gg)
var eXE=_oz(z,203,e,s,gg)
_(tWE,eXE)
_(oRE,tWE)
var bYE=_mz(z,'view',['bindtap',204,'class',1,'data-value',2],[],e,s,gg)
var oZE=_oz(z,207,e,s,gg)
_(bYE,oZE)
_(oRE,bYE)
var x1E=_mz(z,'view',['bindtap',208,'class',1,'data-value',2],[],e,s,gg)
var o2E=_oz(z,211,e,s,gg)
_(x1E,o2E)
_(oRE,x1E)
var f3E=_mz(z,'view',['bindtap',212,'class',1,'data-value',2],[],e,s,gg)
var c4E=_oz(z,215,e,s,gg)
_(f3E,c4E)
_(oRE,f3E)
_(oD,oRE)
}
var fE=_v()
_(r,fE)
if(_oz(z,216,e,s,gg)){fE.wxVkey=1
var h5E=_n('view')
_rz(z,h5E,'class',217,e,s,gg)
var o6E=_mz(z,'input',['bindinput',218,'data-key',1,'maxlength',2,'placeholder',3,'value',4],[],e,s,gg)
_(h5E,o6E)
var c7E=_n('view')
var o8E=_n('text')
var l9E=_oz(z,223,e,s,gg)
_(o8E,l9E)
_(c7E,o8E)
var a0E=_mz(z,'switch',['bindchange',224,'checked',1],[],e,s,gg)
_(c7E,a0E)
_(h5E,c7E)
var tAF=_n('view')
_rz(z,tAF,'style',226,e,s,gg)
var eBF=_n('view')
var bCF=_oz(z,227,e,s,gg)
_(eBF,bCF)
_(tAF,eBF)
var oDF=_n('view')
var xEF=_mz(z,'input',['bindinput',228,'data-key',1,'maxlength',2,'placeholder',3,'style',4,'value',5],[],e,s,gg)
_(oDF,xEF)
_(tAF,oDF)
_(h5E,tAF)
var oFF=_n('view')
_rz(z,oFF,'class',234,e,s,gg)
var fGF=_n('view')
var cHF=_oz(z,235,e,s,gg)
_(fGF,cHF)
_(oFF,fGF)
var hIF=_n('view')
var oJF=_oz(z,236,e,s,gg)
_(hIF,oJF)
_(oFF,hIF)
_(h5E,oFF)
var cKF=_n('view')
_rz(z,cKF,'class',237,e,s,gg)
var oLF=_mz(z,'view',['bindtap',238,'class',1,'data-type',2],[],e,s,gg)
var lMF=_oz(z,241,e,s,gg)
_(oLF,lMF)
_(cKF,oLF)
_(h5E,cKF)
_(fE,h5E)
}
var cF=_v()
_(r,cF)
if(_oz(z,242,e,s,gg)){cF.wxVkey=1
var aNF=_n('view')
_rz(z,aNF,'class',243,e,s,gg)
var tOF=_mz(z,'input',['bindinput',244,'data-key',1,'maxlength',2,'placeholder',3,'value',4],[],e,s,gg)
_(aNF,tOF)
var ePF=_mz(z,'textarea',['bindinput',249,'data-key',1,'maxlength',2,'placeholder',3,'value',4],[],e,s,gg)
_(aNF,ePF)
var bQF=_n('view')
_rz(z,bQF,'class',254,e,s,gg)
var oRF=_mz(z,'view',['bindtap',255,'class',1,'data-type',2],[],e,s,gg)
var xSF=_oz(z,258,e,s,gg)
_(oRF,xSF)
_(bQF,oRF)
var oTF=_mz(z,'view',['bindtap',259,'class',1,'data-type',2],[],e,s,gg)
var fUF=_oz(z,262,e,s,gg)
_(oTF,fUF)
_(bQF,oTF)
var cVF=_mz(z,'view',['bindtap',263,'class',1,'data-type',2],[],e,s,gg)
var hWF=_oz(z,266,e,s,gg)
_(cVF,hWF)
_(bQF,cVF)
_(aNF,bQF)
_(cF,aNF)
}
var hG=_v()
_(r,hG)
if(_oz(z,267,e,s,gg)){hG.wxVkey=1
var oXF=_n('view')
_rz(z,oXF,'class',268,e,s,gg)
var cYF=_n('view')
_rz(z,cYF,'class',269,e,s,gg)
var oZF=_mz(z,'input',['bindinput',270,'data-key',1,'maxlength',2,'placeholder',3,'value',4],[],e,s,gg)
_(cYF,oZF)
var l1F=_mz(z,'view',['bindtap',275,'class',1],[],e,s,gg)
var a2F=_oz(z,277,e,s,gg)
_(l1F,a2F)
_(cYF,l1F)
_(oXF,cYF)
var t3F=_mz(z,'view',['bindlongpress',278,'class',1,'data-value',2],[],e,s,gg)
var e4F=_n('view')
var b5F=_oz(z,281,e,s,gg)
_(e4F,b5F)
_(t3F,e4F)
_(oXF,t3F)
var o6F=_n('view')
_rz(z,o6F,'class',282,e,s,gg)
var x7F=_mz(z,'textarea',['bindinput',283,'data-key',1,'maxlength',2,'placeholder',3,'value',4],[],e,s,gg)
_(o6F,x7F)
var o8F=_n('view')
_rz(z,o8F,'class',288,e,s,gg)
var f9F=_mz(z,'view',['bindtap',289,'class',1],[],e,s,gg)
var c0F=_oz(z,291,e,s,gg)
_(f9F,c0F)
_(o8F,f9F)
var hAG=_mz(z,'view',['bindtap',292,'class',1],[],e,s,gg)
var oBG=_oz(z,294,e,s,gg)
_(hAG,oBG)
_(o8F,hAG)
_(o6F,o8F)
_(oXF,o6F)
_(hG,oXF)
}
var oH=_v()
_(r,oH)
if(_oz(z,295,e,s,gg)){oH.wxVkey=1
var cCG=_n('view')
_rz(z,cCG,'class',296,e,s,gg)
var oDG=_n('view')
_rz(z,oDG,'class',297,e,s,gg)
var lEG=_n('view')
var aFG=_n('label')
var tGG=_oz(z,298,e,s,gg)
_(aFG,tGG)
_(lEG,aFG)
var eHG=_n('text')
var bIG=_oz(z,299,e,s,gg)
_(eHG,bIG)
_(lEG,eHG)
_(oDG,lEG)
var oJG=_n('view')
var xKG=_n('label')
var oLG=_oz(z,300,e,s,gg)
_(xKG,oLG)
_(oJG,xKG)
var fMG=_n('text')
var cNG=_oz(z,301,e,s,gg)
_(fMG,cNG)
_(oJG,fMG)
_(oDG,oJG)
var hOG=_n('view')
var oPG=_n('label')
var cQG=_oz(z,302,e,s,gg)
_(oPG,cQG)
_(hOG,oPG)
var oRG=_n('text')
var lSG=_oz(z,303,e,s,gg)
_(oRG,lSG)
_(hOG,oRG)
_(oDG,hOG)
var aTG=_n('view')
var tUG=_n('label')
var eVG=_oz(z,304,e,s,gg)
_(tUG,eVG)
_(aTG,tUG)
var bWG=_n('text')
var oXG=_oz(z,305,e,s,gg)
_(bWG,oXG)
_(aTG,bWG)
_(oDG,aTG)
var xYG=_n('view')
var oZG=_n('label')
var f1G=_oz(z,306,e,s,gg)
_(oZG,f1G)
_(xYG,oZG)
var c2G=_n('text')
var h3G=_oz(z,307,e,s,gg)
_(c2G,h3G)
_(xYG,c2G)
_(oDG,xYG)
var o4G=_n('view')
var c5G=_n('label')
var o6G=_oz(z,308,e,s,gg)
_(c5G,o6G)
_(o4G,c5G)
var l7G=_n('text')
var a8G=_oz(z,309,e,s,gg)
_(l7G,a8G)
_(o4G,l7G)
_(oDG,o4G)
_(cCG,oDG)
_(oH,cCG)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/testconfig/testconfig.wxml'] = [$gwx1_XC_0, './pages/testconfig/testconfig.wxml'];else __wxAppCode__['pages/testconfig/testconfig.wxml'] = $gwx1_XC_0( './pages/testconfig/testconfig.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/testconfig/testconfig.wxss'] = setCssToHead([".",[1],"page{background-color:#fff;font-size:",[0,32],";padding:",[0,30],"}\n.",[1],"mask{background-color:rgba(0,0,0,.7);height:100%;left:0;position:fixed;top:0;width:100%;z-index:9}\n.",[1],"highlight{color:#3484f5;font-weight:700}\nwx-input,wx-textarea{background-color:#eee;padding:",[0,10],"}\n.",[1],"user-info .",[1],"content{background-color:#3484f5;border-radius:",[0,10],";color:#fff;padding:",[0,20],"}\n.",[1],"user-info .",[1],"content wx-view{margin-bottom:",[0,10],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.",[1],"user-info .",[1],"content wx-view:last-child{margin-bottom:0}\n.",[1],"user-info .",[1],"content wx-text{font-weight:700}\n.",[1],"notes{color:#666;font-size:",[0,20],";margin:",[0,10],"}\n.",[1],"features .",[1],"feature-item{align-items:center;background-color:#fff;border-radius:",[0,50],";box-shadow:",[0,10]," ",[0,10]," ",[0,20]," #ccc;display:flex;height:",[0,100],";justify-content:space-between;margin-bottom:",[0,20],";padding:0 ",[0,50],"}\n.",[1],"features .",[1],"feature-item:last-child{margin:0}\n.",[1],"features .",[1],"arrow::after{border-right:1px solid #666;border-top:1px solid #666;content:\x22\x22;height:",[0,20],";position:relative;top:",[0,10],";transform:translate(-50%,-50%) rotate(45deg);width:",[0,20],"}\n.",[1],"features .",[1],"local-navigate{display:block;height:unset;padding:",[0,20]," ",[0,50],"}\n.",[1],"features .",[1],"local-navigate .",[1],"url-input{margin:",[0,20]," 0}\n.",[1],"pop-bottom{background:#fff;border-radius:",[0,10],";bottom:0;box-sizing:border-box;padding:",[0,40]," ",[0,40]," ",[0,80],";position:fixed;width:100%;z-index:10}\n.",[1],"pop-bottom wx-textarea{box-sizing:border-box;font-size:",[0,32],";height:",[0,200],";margin-bottom:",[0,40],";width:100%}\n.",[1],"local-navigate .",[1],"btn-wrapper,.",[1],"pop-bottom .",[1],"btn-wrapper{display:flex;flex-direction:row;justify-content:space-between}\n.",[1],"local-navigate .",[1],"btn-item,.",[1],"pop-bottom .",[1],"btn-item{border:1px solid #3484f5;border-radius:",[0,10],";color:#3484f5;height:",[0,60],";line-height:",[0,60],";padding:0 ",[0,10],"}\n.",[1],"clickView{background-color:#3484f5}\n.",[1],"env wx-view{border-bottom:1px solid #ccc;height:",[0,80],";line-height:40px;text-align:center}\n.",[1],"nav-h5 wx-view{display:flex;justify-content:space-between;margin-top:",[0,20],"}\n.",[1],"nav-h5 .",[1],"res-wrapper{flex-direction:column}\n.",[1],"nav-h5 .",[1],"res-wrapper wx-view:last-child{box-sizing:border-box;padding:",[0,20],"}\n.",[1],"pop-bottom .",[1],"res-wrapper wx-view:last-child{background-color:#87ceeb;height:",[0,200],";overflow:scroll;word-break:break-all}\n.",[1],"nav-miniapp wx-input{margin-bottom:",[0,40],"}\n.",[1],"input-section{align-items:center;display:flex}\n.",[1],"input-section wx-input{flex:1;margin-right:",[0,40],"}\n.",[1],"storage .",[1],"res-wrapper{margin:",[0,40]," 0}\n.",[1],"doc{align-items:center;display:flex;justify-content:center;margin:",[0,20]," 0}\n.",[1],"radio-group{display:flex;flex-wrap:wrap}\n.",[1],"features .",[1],"feature-item.",[1],"mars-change{height:unset;padding:",[0,20]," ",[0,50],"}\n.",[1],"mars-change .",[1],"radio{text-align:right;width:100%}\n.",[1],"storage-set{display:flex;flex-direction:column}\n.",[1],"storage-btn{display:flex}\n.",[1],"storage-btn .",[1],"storage-btn-active{border-color:#3484f5;color:#3484f5;margin-left:6px}\n.",[1],"storage-btn .",[1],"storage-btn-gray{border-color:#999;color:#999;margin-left:6px}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/testconfig/testconfig.wxss:1:2208)",{path:"./pages/testconfig/testconfig.wxss"});
}