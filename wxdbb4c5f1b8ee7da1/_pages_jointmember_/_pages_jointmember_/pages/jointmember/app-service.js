var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/jointmember/components/_bindqq-modal.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/jointmember/components/_count-down.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/jointmember/components/_most-expected-movie.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/jointmember/components/_open-modal.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/jointmember/components/_popular-show.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/jointmember/index.json'] = {"navigationBarTitleText":"联合会员","usingComponents":{"exception":"../../components/exception/index","mostExpectedMovie":"./components/_most-expected-movie","popularShow":"./components/_popular-show","countDown":"./components/_count-down","openModal":"./components/_open-modal","bindqqModal":"./components/_bindqq-modal"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/jointmember/index.wxml"]=["./footer.wxml","./tpl/jointmember/_interest.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11 || [];
__WXML_GLOBAL__.ops_set.$gwx11=z;
__WXML_GLOBAL__.ops_init.$gwx11=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx11();$gwx11_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_0 || [];
function gz$gwx11_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showqqModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_0=true;
var x=['./pages/jointmember/components/_bindqq-modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jointmember/components/_bindqq-modal.wxml'] = [$gwx11_XC_0, './pages/jointmember/components/_bindqq-modal.wxml'];else __wxAppCode__['pages/jointmember/components/_bindqq-modal.wxml'] = $gwx11_XC_0( './pages/jointmember/components/_bindqq-modal.wxml' );
	;__wxRoute = "pages/jointmember/components/_bindqq-modal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jointmember/components/_bindqq-modal.js";define("pages/jointmember/components/_bindqq-modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{showqqModal:Boolean,qqModalContent:Object},data:{qq:"",qqcopy:""},attached:function(){},methods:{changeqq:function(t){this.setData({qq:t.detail.value})},changecopyqq:function(t){this.setData({qqcopy:t.detail.value})},_handleSubmitqq:function(){var t=this.data.qq;this.validateInput()&&this.triggerEvent("submit",{qq:t})},_handleClose:function(){this.setData({qq:"",qqcopy:""}),this.triggerEvent("close")},validateInput:function(){var t=this.data,a=t.qq,e=t.qqcopy,i=/^\d{5,10}$/;return a&&e?i.test(a)&&i.test(e)?a===e||void this.toast("两次输入不一致，请重新输入"):void this.toast("请录入正确的QQ号"):void this.toast("请输入QQ号")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/jointmember/components/_bindqq-modal.js'});require("pages/jointmember/components/_bindqq-modal.js");$gwx11_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_1=true;
var x=['./pages/jointmember/components/_count-down.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jointmember/components/_count-down.wxml'] = [$gwx11_XC_1, './pages/jointmember/components/_count-down.wxml'];else __wxAppCode__['pages/jointmember/components/_count-down.wxml'] = $gwx11_XC_1( './pages/jointmember/components/_count-down.wxml' );
	;__wxRoute = "pages/jointmember/components/_count-down";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jointmember/components/_count-down.js";define("pages/jointmember/components/_count-down.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{disOrderId:String,minutes:String,second:String,actionType:Number},attached:function(){},methods:{_handleSubmit:function(){var t=this.data.disOrderId;this.triggerEvent("repay",{disOrderId:t})},_handleCancel:function(){this.triggerEvent("cancel")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/jointmember/components/_count-down.js'});require("pages/jointmember/components/_count-down.js");$gwx11_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_2 || [];
function gz$gwx11_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'coming']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_2=true;
var x=['./pages/jointmember/components/_most-expected-movie.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_2_1()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_2";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jointmember/components/_most-expected-movie.wxml'] = [$gwx11_XC_2, './pages/jointmember/components/_most-expected-movie.wxml'];else __wxAppCode__['pages/jointmember/components/_most-expected-movie.wxml'] = $gwx11_XC_2( './pages/jointmember/components/_most-expected-movie.wxml' );
	;__wxRoute = "pages/jointmember/components/_most-expected-movie";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jointmember/components/_most-expected-movie.js";define("pages/jointmember/components/_most-expected-movie.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var i=0,e=Array(t.length);i<t.length;i++)e[i]=t[i];return e}return Array.from(t)}var i=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},e=require("../../../scripts/movie"),o=getApp();o.MovieComponent({properties:{},data:{limit:10,offset:0,coming:[],paging:{},hasMore:!1,lock:!1},attached:function(){this.fetchMovie()},methods:{fetchMovie:function(e){var n=this,r=o.$location.city?o.$location.city.id:0,a=this.data,c=a.limit,s=a.offset,h=a.coming;e&&(c=10,s=0),o.request().get("/mmdb/movie/v1/list/wish/order/coming.json").header({token:o.$user&&o.$user.token,"content-type":"application/json"}).query({ci:r,limit:c,offset:s}).host("api").end().then((function(r){var a=r.body.data;if(a){var c=a.coming,g=a.paging;if(c&&c.length){c.forEach((function(t){t.img=o.img(t.img,96,134),t.comingTitle=t.comingTitle.split(" ")[0]}));var f={paging:g,lock:!1,hasMore:g.hasMore};f=i({},f,e?{offset:c.length,coming:c}:{offset:s+c.length,coming:[].concat(t(h),t(c))}),n.setData(f)}}})).catch((function(t){n.reportError(t)}))},handleWish:function(t){var i=this,n=t.currentTarget.dataset,r=n.movie,a=n.index,c=r.id,s=r.wishst,h=r.wish,g=this.data.coming;o.checkLogin({warn:"添加想看前请先登录",ignoreLogin:!0,success:function(){i.triggerEvent("logined");var t=s?"delete":"post";i.stats("b_27362wna",{movie_id:c,type:"",index:a}),(0,e.movieWish)({method:t,movieId:c}).then((function(t){var e=(t.data||{}).id,o=s?"已取消想看":"已标记想看";e&&(g[a].wish=s?h-1:h+1,g[a].wishst=!s,i.setData({coming:g}),i.toast(o))})).catch((function(t){i.toast("系统繁忙, 请稍后重试～"),i.reportError(t)}))}})},handleClick:function(t){o.goto("/pages/movie/movie?movieId="+t.currentTarget.dataset.id)},movieScroll:function(t){var i=t.detail,e=i.scrollLeft,o=i.scrollWidth,n=this.data,r=n.hasMore,a=n.lock,c=n.coming;c&&c.length&&e/o>.5&&r&&!a&&(this.fetchMovie(),this.setData({lock:!0}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/jointmember/components/_most-expected-movie.js'});require("pages/jointmember/components/_most-expected-movie.js");$gwx11_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_3 || [];
function gz$gwx11_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'modal-trade'])
Z([[6],[[7],[3,'modalContent']],[3,'icon']])
Z([[6],[[7],[3,'modalContent']],[3,'title']])
Z([[6],[[7],[3,'modalContent']],[3,'tips']])
Z([[6],[[7],[3,'modalContent']],[3,'tipsDesc']])
Z([[2,'!=='],[[6],[[7],[3,'modalContent']],[3,'applyStatus']],[1,20]])
Z([[2,'&&'],[[6],[[7],[3,'modalContent']],[3,'isOpen']],[[6],[[7],[3,'openModelData']],[3,'showBindMobile']]])
Z([3,'desc'])
Z([[6],[[7],[3,'modalContent']],[3,'isOpen']])
Z([[6],[[7],[3,'openModelData']],[3,'showMaoyanAccount']])
Z(z[8])
Z(z[9])
Z([[6],[[7],[3,'openModelData']],[3,'showPartnerAccount']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'openModelData']],[3,'externalId']],[1,35]],[[7],[3,'partnerAccount']]])
Z([[6],[[7],[3,'openModelData']],[3,'modalPartnerDateText']])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_3=true;
var x=['./pages/jointmember/components/_open-modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_3_1()
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',1,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,2,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,3,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oH,lK)
if(_oz(z,4,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oH,aL)
if(_oz(z,5,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oH,tM)
if(_oz(z,6,e,s,gg)){tM.wxVkey=1
var bO=_n('view')
var oP=_v()
_(bO,oP)
if(_oz(z,7,e,s,gg)){oP.wxVkey=1
}
var xQ=_n('view')
_rz(z,xQ,'class',8,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,9,e,s,gg)){oR.wxVkey=1
var fS=_v()
_(oR,fS)
if(_oz(z,10,e,s,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
}
else{oR.wxVkey=2
}
oR.wxXCkey=1
_(bO,xQ)
var cT=_n('view')
_rz(z,cT,'class',11,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,12,e,s,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
if(_oz(z,13,e,s,gg)){oV.wxVkey=1
var cW=_v()
_(oV,cW)
if(_oz(z,14,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
}
oV.wxXCkey=1
}
else{hU.wxVkey=2
var oX=_v()
_(hU,oX)
if(_oz(z,15,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
}
hU.wxXCkey=1
_(bO,cT)
oP.wxXCkey=1
_(tM,bO)
}
var eN=_v()
_(oH,eN)
if(_oz(z,16,e,s,gg)){eN.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(hG,oH)
}
hG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jointmember/components/_open-modal.wxml'] = [$gwx11_XC_3, './pages/jointmember/components/_open-modal.wxml'];else __wxAppCode__['pages/jointmember/components/_open-modal.wxml'] = $gwx11_XC_3( './pages/jointmember/components/_open-modal.wxml' );
	;__wxRoute = "pages/jointmember/components/_open-modal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jointmember/components/_open-modal.js";define("pages/jointmember/components/_open-modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{user:Object,openModelData:Object,show:Boolean,modalContent:Object,lifeCycleDesc:String,partnerAccount:String},data:{submitCheck:!1},attached:function(){},methods:{_handleBtnText:function(){var t=this.data,e=t.modalContent,i=t.submitCheck;!e.isOpen||i?(this.triggerEvent("close"),"submit"===e.modalType?this.triggerEvent("submit"):"gotorecord"===e.modalType?this.triggerEvent("opensuccess"):"openfail"===e.modalType&&this.triggerEvent("openfail")):this.toast("请先阅读并同意《购买须知》")},_handleClose:function(){this.triggerEvent("clickclose")},changeAccount:function(){this.triggerEvent("redirecttenvideo");try{var t=this.data.modalContent;this.stats("b_movie_px5hn6oe_mc",{custom:{pagesource:t.statsData.pagesource},type:t.statsData.actionType})}catch(t){}},gotoTips:function(){this.triggerEvent("gototips")},setSubmitCheckEvent:function(){var t=this.data.submitCheck;this.setData({submitCheck:!t})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/jointmember/components/_open-modal.js'});require("pages/jointmember/components/_open-modal.js");$gwx11_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_4 || [];
function gz$gwx11_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showList']])
Z([3,'idx'])
Z([3,'show'])
Z(z[0])
Z([3,'performanceId'])
Z([3,'handleClick'])
Z([3,'show-item'])
Z([[6],[[7],[3,'show']],[3,'performanceId']])
Z([[2,'!=='],[[7],[3,'idx']],[[2,'-'],[[6],[[7],[3,'showList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_4=true;
var x=['./pages/jointmember/components/_popular-show.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_4_1()
var aZ=_v()
_(r,aZ)
if(_oz(z,0,e,s,gg)){aZ.wxVkey=1
var t1=_v()
_(aZ,t1)
var e2=function(o4,b3,x5,gg){
var f7=_mz(z,'view',['catchtap',5,'class',1,'data-id',2],[],o4,b3,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,8,o4,b3,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
_(x5,f7)
return x5
}
t1.wxXCkey=2
_2z(z,3,e2,e,s,gg,t1,'show','idx','performanceId')
}
aZ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_4";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jointmember/components/_popular-show.wxml'] = [$gwx11_XC_4, './pages/jointmember/components/_popular-show.wxml'];else __wxAppCode__['pages/jointmember/components/_popular-show.wxml'] = $gwx11_XC_4( './pages/jointmember/components/_popular-show.wxml' );
	;__wxRoute = "pages/jointmember/components/_popular-show";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jointmember/components/_popular-show.js";define("pages/jointmember/components/_popular-show.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({data:{showList:[]},attached:function(){this.fetchPerformances()},methods:{fetchPerformances:function(){var e=this,n=t.$location;t.request().get("https://wx.maoyan.com/maoyansh/myshow/ajax/performances/0;p=1;s=13").query({cityId:n.city?n.city.id:1,sellChannel:7,token:t.$user.token}).end().then((function(n){var a=n.body.data;if(a){var o=(a||[]).map((function(e){return{name:e.name,posterUrl:t.img(e.posterUrl,96,134),showTimeRange:e.showTimeRange,performanceId:e.performanceId}}));e.setData({showList:o})}})).catch((function(t){e.reportError(t)}))},handleClick:function(e){this.stats("b_movie_cibrujy8_mc"),t.goto("/pages/show/detail/index?id="+e.currentTarget.dataset.id)},handleLastClick:function(e){this.stats("b_movie_cibrujy8_mc"),t.goto("/pages/show/index/index")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/jointmember/components/_popular-show.js'});require("pages/jointmember/components/_popular-show.js");$gwx11_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_5 || [];
function gz$gwx11_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoad'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[1])
Z([3,'joint-member'])
Z([a,[3,'background-color: '],[[6],[[7],[3,'configData']],[3,'bgColor']],[3,'; color: '],[[6],[[7],[3,'configData']],[3,'titleColor']]])
Z([[2,'&&'],[[7],[3,'hasUnpaidOrder']],[[2,'!'],[[2,'!'],[[7],[3,'minutes']]]]])
Z([[2,'&&'],[[7],[3,'applyInfo']],[[6],[[7],[3,'applyInfo']],[3,'actionType']]])
Z([3,'cancelPaid'])
Z([3,'handleSubmit'])
Z([[7],[3,'disOrderId']])
Z([[7],[3,'minutes']])
Z([[7],[3,'second']])
Z([3,'user-related'])
Z([3,'handleLogin'])
Z([3,'user-info-block'])
Z([[6],[[7],[3,'user']],[3,'userName']])
Z([[2,'==='],[[7],[3,'userCardStatus']],[1,1]])
Z([[6],[[7],[3,'applyInfo']],[3,'sellPrice']])
Z([[10],[[7],[3,'configData']]])
Z([3,'jointmember-interest'])
Z([3,'getUserInfo'])
Z([3,'most-expected-movie'])
Z([3,'handleClickCloseModal'])
Z([3,'closeOpenModal'])
Z([3,'gotoTips'])
Z([3,'handleOpenFailed'])
Z([3,'gotoRecord'])
Z([3,'tenvideoLogin'])
Z(z[8])
Z([[2,'||'],[[6],[[7],[3,'applyInfo']],[3,'lifeCycleDesc']],[1,'']])
Z([[7],[3,'modalContent']])
Z([[7],[3,'configData']])
Z([[7],[3,'partnerAccount']])
Z([[7],[3,'showOpenModal']])
Z([[7],[3,'user']])
Z([3,'closeBindQQModal'])
Z([3,'bindQQAccount'])
Z([[7],[3,'qqModalContent']])
Z([[7],[3,'showqqModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_5=true;
var x=['./pages/jointmember/index.wxml','../../tpl/jointmember/_interest.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_5_1()
var o0=e_[x[0]].i
var cAB=e_[x[0]].j
_ai(o0,x[1],e_,x[0],1,1)
var oBB=_mz(z,'exception',['bindrefresh',0,'type',1,'visible',1],[],e,s,gg)
_(r,oBB)
var lCB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,5,e,s,gg)){aDB.wxVkey=1
var tEB=_mz(z,'countDown',['actionType',6,'bindcancel',1,'bindrepay',2,'disOrderId',3,'minutes',4,'second',5],[],e,s,gg)
_(aDB,tEB)
}
var eFB=_n('view')
_rz(z,eFB,'class',12,e,s,gg)
var oHB=_mz(z,'view',['catchtap',13,'class',1],[],e,s,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,15,e,s,gg)){xIB.wxVkey=1
var oJB=_v()
_(xIB,oJB)
if(_oz(z,16,e,s,gg)){oJB.wxVkey=1
}
oJB.wxXCkey=1
}
else{xIB.wxVkey=2
}
xIB.wxXCkey=1
_(eFB,oHB)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,17,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
_(lCB,eFB)
var fKB=_v()
_(lCB,fKB)
var cLB=_oz(z,19,e,s,gg)
var hMB=_gd(x[0],cLB,e_,d_)
if(hMB){
var oNB=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[0],1,2681)
var cOB=_mz(z,'mostExpectedMovie',['bindlogined',20,'id',1],[],e,s,gg)
_(lCB,cOB)
var oPB=_n('popularShow')
_(lCB,oPB)
var lQB=_mz(z,'openModal',['bindclickclose',22,'bindclose',1,'bindgototips',2,'bindopenfail',3,'bindopensuccess',4,'bindredirecttenvideo',5,'bindsubmit',6,'lifeCycleDesc',7,'modalContent',8,'openModelData',9,'partnerAccount',10,'show',11,'user',12],[],e,s,gg)
_(lCB,lQB)
var aRB=_mz(z,'bindqqModal',['bindclose',35,'bindsubmit',1,'qqModalContent',2,'showqqModal',3],[],e,s,gg)
_(lCB,aRB)
aDB.wxXCkey=1
aDB.wxXCkey=3
_(r,lCB)
_ic(x[2],e_,x[0],e,s,r,gg);
o0.pop()
cAB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_5";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jointmember/index.wxml'] = [$gwx11_XC_5, './pages/jointmember/index.wxml'];else __wxAppCode__['pages/jointmember/index.wxml'] = $gwx11_XC_5( './pages/jointmember/index.wxml' );
	;__wxRoute = "pages/jointmember/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jointmember/index.js";define("pages/jointmember/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(e[o]=a[o])}return e},a=require("../../models/url"),o=(e=a)&&e.__esModule?e:{default:e},n=getApp(),s=require("../../scripts/config"),i=require("../../tpl/search/_search-bar"),r={130:!0,126:!0},c=t({},i,{data:t({externalId:"",pagesource:"walletshare",exception:{type:0},user:{},interestData:{},configData:{},inventoryApplyButtonText:"",fixed:!1,showOpenModal:!1,showqqModal:!1,modalContent:null,qqModalContent:null,dialogText:"",partnerAccount:"",backgroundImage:"",expireTime:null,hasBuyPlus:!0,inventory:!0,memberCardCombineId:null,unpaidOrder:null,userCardStatus:0,userCardStatusDesc:"",applyInfo:{},hasUnpaidOrder:!1,disOrderId:"",unpaidOrderTime:0,minutes:0,second:0},i,{Luckin_Coffee:130}),onLoad:function(e){var t=wx.getLaunchOptionsSync(),a=t&&t.query,o=e.id,s=e.pagesource,i=e.nick,r=void 0===i?"":i;o?this.options=e:(o=a&&a.id,s=a&&a.pagesource,this.options=a),this.getUserInfo(),this.getJointConfig(),this.setData({externalId:o,pagesource:s,exception:{type:0},partnerAccount:r}),n.updateCode(),this.initCity(e),this.mostExpectedMovie=this.selectComponent("#most-expected-movie")},onShow:function(){this.getDetail(),this.mostExpectedMovie.fetchMovie(!0)},onUnload:function(){delete c.val_cid,clearTimeout(this.timer)},onPageScroll:function(e){var t=wx.getSystemInfoSync().windowHeight;e.scrollTop+200>t?this.setData({fixed:!0}):this.setData({fixed:!1})},onShareAppMessage:function(){var e=this.data.configData,t=void 0===e?{}:e,a=t.shareTitle,s=t.shareDesc,i=t.shareImgLarge,r=o.default.getCurrentPageUrlWithArgs();return{path:r="pages/movie/index?"+n.shareParams({redirect:"/"+r}),title:a,desc:s,imageUrl:i}},getDetail:function(){var e=this,t=this.options,a=t.pagesource,o=t.id;wx.showToast({icon:"loading"}),n.request().get("/crystal/combine/show/detail.json").query({channelId:4,lat:n.getPropSafely("$location.latitude",n,""),lng:n.getPropSafely("$location.longitude",n,""),externalId:o}).header({"content-type":"application/json",token:n.$user.token}).host("api").end().then((function(t){wx.hideToast();var o=t.body,s=o.data,i=o.success;if(s&&i){var r=s.backgroundImage,c=s.expireTime,d=s.hasBuyPlus,u=s.inventory,p=s.memberCardCombineId,l=s.unpaidOrder,m=s.userCardStatus,h=s.userCardStatusDesc,g=s.subCombineVOList,v=(void 0===g?[]:g)[0]||{},f=v.showApplyButton?v.applyButtonText:"生效中",y=u?f:"已抢光";e.setData({backgroundImage:n.img(r,750,652),expireTime:c,hasBuyPlus:d,inventory:u,memberCardCombineId:p,unpaidOrder:l,userCardStatus:m,userCardStatusDesc:h,applyInfo:v,inventoryApplyButtonText:y,hasUnpaidOrder:l&&l.remainPaidTime>0,disOrderId:l&&l.orderId,unpaidOrderTime:l&&l.remainPaidTime},(function(){l&&l.remainPaidTime&&this.startTimer();var e=void 0;u?v.showApplyButton&&(e=0===v.actionType?"b_movie_n7tsfmvu_mv":"b_movie_58cwt9zo_mv"):e="b_movie_jo6bktfl_mv",this.stats("view",e,{custom:{pagesource:a}})}))}else e.setData({exception:{type:2}})})).catch((function(t){wx.hideToast(),e.reportError(t)}))},getTenvideoInfo:function(){var e=this;return n.request().get("/jointmember/getTenvideoInfo.json").header({token:n.$user.token}).host("jointmember").end().catch((function(t){e.reportError(t)}))},getModalPartnerDateText:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=this.data.externalId,a=[121].includes(+t);return r[t]?"":a?"1个月":e+"天"},getJointConfig:function(){var e=this,t=this.options.id;n.request().get("/jointmember/getJoint.json").query({id:t}).header({"content-type":"application/json",token:n.$user.token}).host("jointmember").end().then((function(t){if(t&&t.body.success&&t.body.data){var a=t.body.data,o=JSON.parse(a.partnerInterests)||[];a.partnerInterests=o,a.modalPartnerDateText=e.getModalPartnerDateText(a.modalPartnerDate),c.val_cid=a.cid,e.dynamicLxInstance(c),e.setData({configData:a})}})).catch((function(t){e.reportError(t)}))},cancelPaid:function(){var e=this,t=this.data,a=t.disOrderId,o=t.applyInfo,s=t.pagesource;this.tagStats("b_movie_o7z5wncu_mc",{type:o&&o.actionType,custom:{pagesource:s}}),n.request().get("/ordercenter/release.json").query({orderId:a}).header({"content-type":"application/json",token:n.$user.token}).host("api").end((function(t,a){if(t)return e.toast("订单取消失败"),void e.reportError({message:"联合会员-cancelOrder",error:{stack:t.stack,message:t.message}});var o=a.body,n=o.success,s=o.errMsg;s?e.toast(s||"订单取消失败"):n&&(e.clearTimer(),e.toast("订单已取消"))}))},handleSubmit:function(e){var t=this,a=e.detail&&e.detail.disOrderId,o=this.data,s=o.applyInfo,i=o.user,r=o.pagesource;n.checkLogin({success:function(){var e=n.$location,o="/trade/submitSellOrder.json",c=s.dealId,d=s.sellPrice;try{a&&t.tagStats("b_movie_mk78e34c_mc",{custom:{pagesource:r},type:s.actionType}),t.tagStats("b_movie_qroi9uv6_mc",{type:s.actionType,custom:{pagesource:r}})}catch(e){}var u={userPhone:i?i.mobile:"",dealList:JSON.stringify([{dealId:c,quantity:1}]),channelId:n.channelId,clientType:"wechat_small_program",uuid:n.$uuid,ci:e.city?e.city.id:1,lat:e.latitude,lng:e.longitude,payChannel:3,wxAppId:n.appId,version_name:n.config.version,version:n.config.version,openid:n.$user.openId};for(var p in a?(u.disOrderId=a,o="/goods/trade/order/"+a+"/wx/pay/request.json"):u.payMoney=d/100,u)u[p]||delete u[p];wx.showToast({icon:"loading"}),t.submit(o,u)}})},submit:function(e,t){var a=this,o=this.data,s=o.applyInfo,i=o.configData,r=o.pagesource,c=i.boid;n.request().post(e).header({token:n.$user.token,"content-type":"application/x-www-form-urlencoded"}).send(t).host("api").ta().end().then((function(e){wx.hideToast();var t=e.body,o=t.data,n=t.success,i=t.errMsg;if(!i&&n&&o){var d=o.disOrderId,u=o.url,p=o.payCode,l=o.priceChangeTips,m=a.paySuccess.bind(a,d);try{a.stats("order",c,{order_id:o.disOrderId,type:s.actionType,custom:{pagesource:r}})}catch(e){}return 1==+p&&m(),a.getDetail(),l?void wx.showModal({title:"价格变动",content:l,success:function(){a.requestPay(u,m)}}):a.requestPay(u,m)}a.toast(i||"活动火爆，请稍后再试~")})).catch((function(e){wx.hideToast(),"requestPayment:fail cancel"===e.errMsg?(a.toast("取消支付"),a.getDetail()):(a.toast("活动火爆，请稍后再试~"),a.reportError({message:"联合会员-下单失败",error:{stack:e.stack,message:e.message}}))}))},requestPay:function(e,a){return new Promise((function(o,n){var s=t({},JSON.parse(e),{success:a,fail:function(e){n(e)},complete:function(e){o(e)}});wx.requestPayment(s)}))},validateQualification:function(){var e=this;n.request().post(url).header({token:n.$user.token,"content-type":"application/x-www-form-urlencoded","x-ta":"true","x-host":"http://maoyanapi.vip.sankuai.com"}).send(queryData).end().then((function(t){wx.hideToast();var a=t.body,o=a.data,n=a.success,s=a.errMsg;return!(s||!n||!o)||(e.toast(s||"活动火爆，请稍后再试~"),!1)})).catch((function(t){wx.hideToast(),e.toast("活动火爆，请稍后再试~")}))},paySuccess:function(e){this.payResult(e,5)},payResult:function(e,t){var a=this,o=this.data,s=o.applyInfo,i=o.configData.tipsDesc,c=o.pagesource,d=o.externalId;wx.showLoading({title:"开通中，请稍后...."}),n.request().get("/crystal/combine/show/apply/status.json").query({applyOrderId:e}).header({"content-type":"application/json",token:n.$user.token}).host("api").end().then((function(o){var n=o.body,u=n.data,p=n.success,l=n.errMsg;if(!u||!p||l)throw new Error("获取支付结果失败"+l);var m=u.applyStatus,h=u.applyDesc;a.setData({applyStatus:m}),a.clearTimer(),10===m?(wx.hideLoading(),a.getDetail(),a.showOpenModal({btnText:"查看"+h+"详情",modalType:"gotorecord",isOpen:!1,applyButtonText:h,title:h+"成功",tips:"猫眼会员权益已发放",tipsDesc:i,showExternalCardDate:!r[""+Number(d)],statsData:{mvBid:"b_movie_andv0ye0_mv",btnMcBid:"b_movie_5eqapngc_mc",closeMcBid:"b_movie_4m6c9qdr_mc",actionType:s.actionType,pagesource:c}}),a.stats("view","b_movie_ohocaoej_mv",{type:s.actionType,status:"1",custom:{pagesource:c}})):20===m?(wx.hideLoading(),a.getDetail(),a.showOpenModal({icon:"jointmember/fail.png",btnText:"我知道了",modalType:"openfail",isOpen:!1,title:h,tips:"如您已完成支付，钱款将按照原路径退还至您的账户，请耐心等待",openFalse:!0,showExternalCardDate:!r[""+Number(d)],statsData:{mvBid:"b_movie_9lzxoax2_mv",btnMcBid:"b_movie_sdhzvnkt_mc",closeMcBid:"b_movie_gvm0ug8j_mc",actionType:s.actionType,pagesource:c},applyStatus:m}),a.stats("view","b_movie_ohocaoej_mv",{type:s.actionType,status:"0"})):t>0?(t--,setTimeout((function(){return a.payResult(e,t)}),2e3)):wx.hideLoading()})).catch((function(e){wx.hideToast(),wx.showToast({title:"网络开小差了，请稍后重试～",icon:"none"}),a.reportError({message:"联合会员-获取开通结果失败",error:{stack:e.stack,message:e.message}})}))},handleLogin:function(){var e=this,t=this.data.user;n.login().then((function(){t.mobile||(e.getUserInfo(),e.getDetail())})).catch((function(t){e.reportError({message:"联合会员-登录失败",error:{stack:t.stack,message:t.message}})}))},getUserInfo:function(){var e=n.$user.mobile,t=n.$user.wxUserInfo,a=void 0===t?{}:t,o="",s="";a.userInfo&&(o=a.userInfo.nickName,s=a.userInfo.avatarUrl),!o||e?this.setData({user:{userName:o,mobile:e&&e.replace(/(\d{3})\d{4}(\d{4})$/,"$1****$2"),avatarUrl:s}}):this.toast("请绑定手机号再开通哦～")},tenvideoLogin:function(){var e=this.data,t=e.pagesource,a=e.externalId,o=s.webhost.eagle+"/common/callback?userId="+n.$user.userId+"&token="+n.$user.token+"&pagesource="+t+"&id="+a+"&from=wxapp",i="https://film.qq.com/h5/vplus/oauth/index.html?channelid=maoyanvip&ru="+encodeURIComponent(o)+"&actType=2&type=wx",r="/pages/webview/webview?url="+encodeURIComponent(i);n.goto(r)},clickOpen:function(){var e=this,t=this.data.pagesource,a=this.data,o=a.user,s=a.externalId,i=a.applyInfo,r=a.partnerAccount,c=void 0;n.login().then((function(){o.mobile||(e.getUserInfo(),e.getDetail()),c=0===i.actionType?"b_movie_n7tsfmvu_mc":"b_movie_58cwt9zo_mc";try{e.tagStats(c,{custom:{pagesource:t}})}catch(e){}"35"!==s||r?"20"===s||"102"===s?e.confirmOpenQQModal():e.confirmOpenModal():e.getTenvideoInfo().then((function(t){var a=t.body,o=void 0===a?{}:a;o.success&&o.data&&o.data.nick?(e.setData({partnerAccount:o.data.nick}),e.confirmOpenModal()):e.tenvideoLogin()}))}))},gotoTips:function(){var e=this,t=this.data,a=t.externalId,o=t.pagesource,n=s.host.canary+"/jointmembertips?externalId="+a+"&pagesource="+o;wx.getNetworkType({success:function(t){t&&"none"===t.networkType?e.setData({exception:{type:2}}):wx.navigateTo({url:"/pages/webview/webview?url="+encodeURIComponent(n)})},fail:function(){wx.navigateTo({url:"/pages/webview/webview?url="+encodeURIComponent(n)})}})},gotoRecord:function(){var e=this,t=this.data,a=t.applyInfo,o=t.pagesource,n=s.webhost.eagle+"/jointmemberrecord/all?pagesource="+o;try{this.tagStats("b_movie_5eqapngc_mc",{type:a.actionType,custom:{pagesource:o}})}catch(e){}wx.getNetworkType({success:function(t){t&&"none"===t.networkType?e.setData({exception:{type:2}}):wx.navigateTo({url:"/pages/webview/webview?url="+encodeURIComponent(n)})},fail:function(){wx.navigateTo({url:"/pages/webview/webview?url="+encodeURIComponent(n)})}})},startTimer:function(){var e=this,t=this.data,a=t.unpaidOrderTime,o=t.applyInfo,n=t.pagesource;this.timer&&clearInterval(this.timer);var s=a+Date.now();this.timer=setInterval((function(){var t=Date.now();if(t>s)return e.clearTimer(),void e.toast("订单已取消");var a=Math.floor((s-t)/1e3),o=("0"+Math.floor(a/60)).slice(-2),n=("0"+(a-60*o)).slice(-2);e.setData({minutes:o,second:n})}),500),this.stats("view","b_movie_g8uvp2gi_mv",{custom:{pagesource:n},type:o&&o.actionType})},clearTimer:function(e){this.timer&&clearInterval(this.timer),this.setData({hasUnpaidOrder:!1,disOrderId:"",unpaidOrderTime:0}),e&&e()},confirmOpenModal:function(){var e=this.data,t=e.applyInfo,a=e.pagesource,o=e.partnerAccount,n=e.externalId;this.showOpenModal({isOpen:!0,btnText:"确认"+t.applyButtonText,title:130===Number(n)?t.applyButtonText+"套餐":t.applyButtonText+"联合会员",tips:"请确认账户信息，"+t.applyButtonText+"成功后无法退款或更换",modalType:"submit",appDesc:"开通后可在猫眼电影演出小程序内使用",cardDate:!0,showExternalCardDate:!r[""+Number(n)],partnerAccount:o,statsData:{mvBid:"b_movie_4mc8ypnc_mv",btnMcBid:"b_movie_qroi9uv6_mc",closeMcBid:"b_movie_jyod1pji_mc",changeAccountBid:"b_movie_px5hn6oe_mc",actionType:t.actionType,pagesource:a}})},confirmOpenQQModal:function(){var e={title:"输入QQ账号",dbtn:"确认",cbtn:"取消",statsData:{sureMcBid:"b_movie_onhp4awv_mc",closeMcBid:"b_movie_vimlynir_mc",mvBid:"b_movie_oaee00ur_mv",pagesource:this.data.pagesource}};this.showBindQQModal(e)},showOpenModal:function(e){if(this.setData({showOpenModal:!0,modalContent:e}),e&&e.statsData){var t=e.statsData,a=t.mvBid,o=t.pagesource,n=t.actionType;this.stats("view",a,{type:n,custom:{pagesource:o}})}},showBindQQModal:function(e){if(this.setData({showqqModal:!0,qqModalContent:e}),e&&e.statsData){var t=e.statsData,a=t.mvBid,o=t.pagesource;this.stats("view",a,{custom:{pagesource:o}})}},handleClickCloseModal:function(){var e=this.data,t=e.modalContent,a=void 0===t?{}:t,o=e.applyInfo,n=e.pagesource,s=a.statsData.closeMcBid;this.closeOpenModal(),this.tagStats(s,{type:o&&o.actionType,custom:{pagesource:n}})},closeOpenModal:function(){this.setData({showOpenModal:!1})},handleOpenFailed:function(){var e=this.data,t=e.modalContent,a=void 0===t?{}:t,o=e.applyInfo,n=e.pagesource,s=a.statsData.btnMcBid;this.tagStats(s,{type:o&&o.actionType,custom:{pagesource:n}})},closeBindQQModal:function(){var e=this.data,t=e.qqModalContent,a=void 0===t?{}:t,o=e.pagesource,n=a.statsData.closeMcBid;this.setData({showqqModal:!1}),this.tagStats(n,{custom:{pagesource:o}})},bindQQAccount:function(e){var t=this,a=e.detail.qq,o=this.data,s=o.qqModalContent,i=void 0===s?{}:s,r=o.pagesource,c=o.externalId,d=i.statsData.sureMcBid;try{this.tagStats(d,{custom:{pagesource:r}})}catch(e){}wx.showToast({icon:"loading",title:"正在绑定..."}),n.request().get("/jointmember/bindQQ").query({qq:a,userId:n.$user.userId,externalId:c}).end().then((function(e){wx.hideToast();var o=e.body,n=o.success,s=o.error;if(!n||s)throw new Error("绑定QQ号失败"+s);t.setData({partnerAccount:a,showqqModal:!1}),t.confirmOpenModal()})).catch((function(e){wx.hideToast(),t.toast("网络开小差了,请稍后重试~"),t.reportError({message:"联合会员-绑定QQ号失败",error:{stack:e.stack,message:e.message}})}))},tagStats:function(e,a){var o=this.data,n=o.pagesource,s=o.configData;this.setTag("movie",function(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}({},s.cid,t({bid:e,pagesource:n},a))),this.stats(e,a)},gotoConversion:function(){var e=this.data.pagesource,t=s.webhost.eagle+"/jointmember/conversion?pagesource="+e;n.goto(t)}});n.MoviePage(c)}();
},{isPage:true,isComponent:true,currentFile:'pages/jointmember/index.js'});require("pages/jointmember/index.js");