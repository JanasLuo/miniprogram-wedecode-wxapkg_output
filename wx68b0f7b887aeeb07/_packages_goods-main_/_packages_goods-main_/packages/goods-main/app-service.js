var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/swipe-item/index","b":"/@y-open/tu/src/video/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-main/index.json'] = {"usingComponents":{"_":"../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","c":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","d":"./guarantee-pop/GuaranteeItem","e":"./guarantee-pop/GuaranteeDeclare","f":"./guarantee-pop/GuaranteeEffective","g":"./guarantee-pop/GuaranteePickup","h":"./guarantee-pop/GuaranteeDamageSubsidy","i":"./guarantee-pop/GuaranteeBeautyRights","j":"./guarantee-pop/GuaranteeEatRights","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/YzActionSheet.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/widgets/rt/YzGuaranteeForSkuOrder.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./../../components/YzActionSheet","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"/packages/goods-core/@y/gc/components/common-popup/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../widgets/presale-progress/rt/index","b":"./../ump/goods-activity-detail-block/index","c":"/packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./GrouponGoingListItem","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.json'] = {"component":true,"usingComponents":{"a":"./GrouponGoingList","b":"./GrouponIntroBar","c":"./GrouponGuide","d":"./../DetailPop","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./../DetailPop","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./../DetailPop","c":"./TuanPop","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.json'] = {"component":true,"usingComponents":{"a":"./components/groupon/index","b":"./components/tuan/index","c":"./components/other/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"./../components/ShowCell","b":"./../components/ShowDetail","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/captain/layout/layout","b":"/@y/dt/src/captain/layout/layout-item","c":"/@y/dt/src/captain/item-card/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/list/index","b":"/@y-open/vt/dist/cell/index","c":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","d":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/tabs/index","b":"/@y-open/vt/dist/tab/index","c":"/@y-open/vt/dist/list/index","d":"/@y-open/vt/dist/cell/index","e":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"e":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"/@y-open/vt/dist/button/index.weapp","c":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","d":"./../region-selector/index","e":"./../address-selector/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","c":"./../components/CommonTag","d":"./../components/selector-popup/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../widgets/ecard-intro/rt/index","b":"./../widgets/coupon-intro/rt/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/button/index.weapp","c":"/@y-open/vt/dist/popup/index.weapp","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/button/index.weapp","c":"/@y-open/vt/dist/popup/index.weapp","d":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"d":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./NormalCover","b":"/@y-open/vt/dist/popup/index.weapp","c":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","d":"/packages/async-tee/@y-open/vt/dist/swipe/index","e":"../../../@y-open/vt/dist/image-preview-swipe-item/index","f":"./../components/sku-cover/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.json'] = {"component":true,"usingComponents":{"a":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"./../widgets/recommend-title/rt/index","b":"./../../wsc-tee-statcenter-recommend-goods-local/rt/Main","c":"/@y-open/vt/dist/button/index.weapp","d":"./../ump/components/groupon-recommend/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/captain/item-card/index","b":"/@y/dt/src/captain/layout/layout","c":"/@y/dt/src/captain/layout/layout-item","d":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","c":"/@y/dt/src/captain/item-card/index","d":"/@y/dt/src/captain/layout/layout","e":"/@y/dt/src/captain/layout/layout-item","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags","b":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.json'] = {"component":true,"usingComponents":{"a":"./NoteItemTag","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.json'] = {"component":true,"usingComponents":{"a":"./NoteItemTag","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.json'] = {"component":true,"usingComponents":{"a":"./NoteItemHead","b":"./NoteItemBody","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./../components/NoteList","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/captain/item-card/index","b":"./extra/coupon","c":"./extra/note","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.json'] = {"component":true,"usingComponents":{"a":"./goods-layout","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"./../widgets/rt/RecommendGoodsTitle","b":"/@y-open/vt/dist/list/index","c":"./../components/recommend-goods","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66 || [];
__WXML_GLOBAL__.ops_set.$gwx66=z;
__WXML_GLOBAL__.ops_init.$gwx66=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx66();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("packages/goods-main/c.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.ids=[16],exports.modules={"+BXj":function(t,e,i){var n={0:"当日达",1:"次日达",2:"隔日达"};e.a={getTagName:t=>n[t]||null}},"38pn":function(t,e,i){i.d(e,"b",function(){return n}),i.d(e,"c",function(){return r}),i.d(e,"a",function(){return a});var n=t=>{var{province_list:e,city_list:i,county_list:n}=t,r=(t,e)=>Object.entries(t).map(t=>{var[i,n]=t;return{code:i,name:n,parent:i.slice(0,2*(e-1)).padEnd(6,"0")}});return[r(e,1),r(i,2),r(n,3)]},r=t=>{var{areaCode:e,province:i,city:n,county:r,id:a,addressDetail:s,lat:o,lon:c}=t,u={province:{code:e.slice(0,2).padEnd(6,"0"),name:i},city:{code:e.slice(0,4).padEnd(6,"0"),name:n},county:{code:e,name:r},id:a};return s&&(u.detail=s),o&&c&&(u.latitude=parseFloat(o),u.longitude=parseFloat(c)),u},a=()=>!1},"7dhF":function(t,e,i){i.d(e,"i",function(){return r}),i.d(e,"h",function(){return a}),i.d(e,"e",function(){return s}),i.d(e,"d",function(){return o}),i.d(e,"c",function(){return c}),i.d(e,"b",function(){return u}),i.d(e,"f",function(){return l}),i.d(e,"j",function(){return d}),i.d(e,"a",function(){return p}),i.d(e,"k",function(){return g}),i.d(e,"g",function(){return v});var n=i("9ZMt"),r={0:"card",1:"waterfall",2:"simple",3:"promotion",4:"multi",5:"card2",6:"points",7:"card-shadow",8:"tag-left"},a={CARD:0,WATERFALL:1,SIMPLE:2,PROMOTION:3,MULTI:4,CARD2:5,POINTS:6,CARD_SHADOW:7,TAG_LEFT:8},s={0:"big",1:"small",2:"hybrid",3:"list",5:"three",6:"swipe"},o={BIG:0,SMALL:1,HYBRID:2,LIST:3,THREE:5,SWIPE:6},c={0:"3-2",1:"1-1",2:"3-4",3:"16-9"},u={1:"cover",2:"contain"},l={1:"rect",2:"circle"},d={1:"normal",2:"bold"},p="https://b.yzcdn.cn/public_files/d89746888da2d9510b64a9f031eaecd5.gif",h={note:"/packages/shop/shopnote/detail/index",coupon:"/packages/user/coupon/shop/index",goods:"/pages/goods/detail/index"},m={note:"/wscshop/shopnote/detail",coupon:"/wscump/coupon/shop",goods:"/wscgoods/detail"};var g="web"===n.default.getEnv()?m:h,v={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"}},"8cCh":function(t,e,i){var n=i("eijD"),r=i("j1X+"),a=i("cibE"),s=i("38pn"),o=i("7lfQ"),c=i("/+Uc"),u=i("Hrzu"),l=null,d=t=>Object(u.a)(t),p=function(){var t=Object(n.a)(function*(){var t=a.a.get();if(t)return t;var e=yield d();if(e.length>0){var i=e.find(t=>t.isDefault),n=[...e].sort((t,e)=>t.id-e.id)[0],c=Object(s.c)(i||n);return a.a.set(c),c}if(yield Object(o.a)("scope.userLocation")){var u=yield r.a.getCurrentRegion();if(u)return a.a.set(u),u}});return function(){return t.apply(this,arguments)}}();e.a={init:t=>{t},destroyed:()=>{null},getAreaList:()=>l?Promise.resolve(l):Object(c.b)().then(t=>(l=t,t)),getUserAddressList:d,getUserAddress:p}},Arjo:function(t,e,i){i.d(e,"a",function(){return c}),i.d(e,"b",function(){return u});var n=i("NHEX"),r=i.n(n),a=i("lCVF"),s=i.n(a),o=i("+66q"),c=["seckill","helpCut","luckyDrawGroup",o.a.AUCTION],u={[o.a.AUCTION](t){var{stepTime:e,stepPrice:i}=t,n="降价幅度：每"+e/1e3/60+"分钟降"+s()(i)+"元";return{label:n,rules:[n]}},seckill(t){var{isCheckRight:e,buyNeedBook:i}=t;if(!1===i)return{};var n=r()(t,"limit.quota",0),a="",s=[];return e&&s.push("预约成功后才能参加秒杀"),(a+=n?"每人限购"+n+"件":"")&&s.push(a),{label:s.join("，"),rules:s}},helpCut(t){var{minPrice:e,shopName:i}=t,n=(e/100).toFixed(2);return{label:"邀请好友帮砍，可"+n+"元购买商品",rules:["1. 活动期间消费者可邀请好友帮忙砍价，好友砍到底价"+n+"元后，即可按"+n+"元购买商品；","2. 好友帮忙砍到底价"+n+"元后，消费者须在有效期内购买砍价商品，逾期商品将恢复零售价；","3. 同一商品，同一用户仅可享受一次优惠价格；","4. 同一商品，同一用户仅能帮好友砍价一次；","5. 砍价商品数量有限。商品售罄后，商品将无法购买，即使你已经发起砍价；","6. 若系统判断用户为恶意刷单，"+i+"针对已下单的商品有权不予发货；对于刷单金额较大或行为较为恶劣者，"+i+"有权追究用户的法律责任。"]}},luckyDrawGroup(t){var{joinNum:e,participantNum:i,goodsTitle:n,couponName:r,shopPhone:a}=t;return{label:"邀请"+(e||i||0)+"名好友成团，即可获得抽奖资格",rules:["开奖时间：活动结束后立即开奖。","1. 活动结束后将从拼团成功的用户中，随机抽取中奖者；","2. 拼团未成功不具备抽奖资格，拼团成功后可获得抽奖资格；一等奖为【"+n+"】"+(r?"二等奖为【"+r+"】":""),"3. 同一商品，同一用户仅限作为团员成团一次，但可以作为团长无限发起拼团，成团后，中奖概率叠加。","4. "+(r?"【"+r+"】在抽奖结束后立即发放，":"")+"【"+n+"】在抽奖结束后72小时内发货。",a?"客服电话：【"+a+"】":""]}}}},BKL7:function(t,e,i){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(e,"__esModule",{value:!0}),e.jumpToLinkByLink=e.getPcOrMobileClientWidth=e.getFloatBase=e.isNewIphone=void 0;var r=i("9VdR"),a=n(i("hmrP"));function s(){var t=r.getSystemInfoSync().model.replace(/\s/g,"-");return /iphone-x|iPhone11|iPhone13|iPhone12(?!,8>)|iPhone14/i.test(t)}e.isNewIphone=s,e.getFloatBase=function(){return s()?84:50},e.getPcOrMobileClientWidth=function(){var t=r.getSystemInfoSync().windowWidth,e=Math.min(t,540);return a.default.isMobile()||a.default.isIPad()?t:e},e.jumpToLinkByLink=function(t){var e=document.createElement("a");e.href=t,e.style.display="none",document.body.appendChild(e),e.click(),document.body.removeChild(e)}},L9n3:function(t,e,i){i.d(e,"a",function(){return r});var n=i("US/N"),r=(t,e)=>Object(n.requestUseCdn)({path:"/wscshop/common/shop-rest.json",method:"GET",data:{kdtId:t,offlineId:e}})},LKlL:function(t,e,i){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=function(t,e){return t.getFullYear()===e.getFullYear()&&t.getMonth()===e.getMonth()&&t.getDate()===e.getDate()};e.default=n,t.exports=e.default},LbBz:function(t,e,i){i.d(e,"a",function(){return s});var n=i("poDo"),r=1,a=2,s=function(t){var{extended_data:e={}}=void 0===t?{}:t,{valid_time_generate_type:i}=e;if(i===r){var{absolute_valid_start_time:s,absolute_valid_end_time:o}=e;return Object(n.b)(s,"YYYY.MM.DD")+" -\n"+Object(n.b)(o,"YYYY.MM.DD")}if(i===a){var{relative_valid_time_begin_interval:c,relative_valid_time_duration:u}=e;return 0===c?"领券当日起"+u+"天可用":1===c?"领券次日起"+u+"天内可用":"领券"+c+"天后生效，\n有效期"+u+"天"}}},LmKK:function(t,e,i){i.d(e,"a",function(){return r});var n=i("US/N"),r=t=>Object(n.default)({path:"/wscump/collage/groupon/can-join-group.json",data:t})},MQ8E:function(t,e,i){i.d(e,"a",function(){return n});var n={type:"card",corner:"circle",layout:"vertical",layoutType:"swipe",titleOpt:{titleFontWeight:"400",titleFontSize:13,vMargin:0,hMargin:0,bgColor:"transparent",height:"38px"},subTitleOpt:{titleFontSize:12,titleLines:1,titleColor:"#969799",vMargin:0,hMargin:0,bgColor:"transparent",height:"26px"},imgOpt:{}}},PIyU:function(t,e,i){i.d(e,"a",function(){return a});var n=i("Fcif"),r=i("7dhF");function a(t,e){return Object(n.a)({type:"card",corner:"circle",align:"left",layoutType:"two",theme:"theme",useTagsSlot:e.showRecommendTags},function(t,e,i){return{mask:t.isSoldout?"soldout":t.isEnd?"end":void 0,imgOpt:{cornerMark:e.showCornerMark,src:t.image_url||t.head_image_url||r.a},imageStyle:{}}}(t,e),function(t){return{titleOpt:{title:t.title,titleFontSize:14,vMargin:0,height:"40px",hMargin:0}}}(t),function(t){return{priceOpt:{fontSize:16,tagGap:2,price:t.price}}}(t),function(t){var{show_ranking_info:e=!1,extended_data:i={}}=t,{rank_no:a,rank_type:s}=i||{},o={};return a&&s?o={itemHeight:"15px",list:[{title:"本店"+r.g[s]+"第"+a,titleColor:"var(--icon, #323233)",titleFontWeight:400,titleFontSize:12,hMargin:0,vMargin:0}]}:e&&(o={itemHeight:"15px",list:[{title:""}]}),{extOpt:Object(n.a)({},o)}}(t))}},QfO8:function(t,e,i){var n=i("Fcif"),r=i("+I+c"),a=i("OK7I"),s=i.n(a),o=["params"],c=null,u="",l="",d={0:{et:"view",ei:"delivery_today_view",en:"当日达曝光"},1:{et:"view",ei:"delivery_tomorrow_view",en:"次日达曝光"},2:{et:"view",ei:"delivery_after_tomorrow_view",en:"隔日达曝光"},3:{et:"view",ei:"delivery_after_three",en:"3天内送达"},4:{et:"view",ei:"delivery_after_four",en:"4天内送达"},5:{et:"view",ei:"delivery_after_five",en:"5天内送达"}},p=t=>{var e,i,{params:a}=t,s=Object(r.a)(t,o),d=Object(n.a)({},s,{params:Object(n.a)({},a,{goods_id:u,user_id:l,component:"EstimatedTimeOfDelivery",lastModified:"202111018"})});return null==(e=c)||null==(i=e.logger)?void 0:i.log(d)};e.a={init:t=>{var e,i,n,r;c=t,u=String((null==(e=c.data)||null==(i=e.goodsBaseInfo)?void 0:i.id)||0),l=String((null==(n=c.data)||null==(r=n.userInfo)?void 0:r.userId)||0)},destroyed:()=>{c=null},showComponent:()=>{return p({et:"view",ei:"estimated_time_component_view",en:"预计送达时间组件曝光",params:{banner_id:(i=s()(8),(null==(t=c)||null==(e=t.logger)?void 0:e.getPageSpm())+"~EstimatedTimeOfDelivery~1~"+i)}});var t,e,i},showTime:(t,e)=>p({et:"view",ei:"delivery_time_view",en:"预计送达时间曝光",params:{estimated_time:null!=e?e:-1,source:t?"alg":"logistics"}}),showAddress:t=>p({et:"view",ei:"shipping_address_view",en:"收货地址曝光",params:{address_source:t?"user_choose":"no_user_choose"}}),showAddressNotSupported:()=>p({et:"view",ei:"delivery_is_not_supported_view",en:"收货地址不支持配送提示曝光"}),showAddressShouldSelect:()=>p({et:"view",ei:"choose_address_note_view",en:"选择地址查看预计送达时间曝光"}),clickAddressShouldSelect:()=>p({et:"click",ei:"choose_address",en:"选择地址查看预计送达时间点击"}),clickAddress:()=>p({et:"click",ei:"change_address_click",en:"切换收货地址点击"}),showRegionPopup:()=>p({et:"view",ei:"choose_province_view",en:"选择所在地区面板曝光"}),clickRegionPopup:()=>p({et:"click",ei:"choose_province_click",en:"选择所在地区面板点击"}),showAddressPopup:()=>p({et:"view",ei:"choose_address_panel_view",en:"选择收货地址面板曝光"}),clickAddressPopup:()=>p({et:"click",ei:"choose_address_panel_click",en:"选择收货地址面板点击"}),showTags:t=>d[t]&&p(d[t])}},QhQU:function(t,e,i){i.d(e,"b",function(){return n}),i.d(e,"a",function(){return r});var n={NORMAL:"NORMAL",SKU:"SKU"},r=44},TTtO:function(t,e,i){i.d(e,"a",function(){return r});var n=i("US/N");function r(t){return Object(n.default)({path:"/wscassets/api/prior-use/pay-channel-v2",data:t,options:{useCdn:!0}})}},V4HK:function(t,e,i){i.d(e,"a",function(){return s});var n=i("Fcif"),r=i("KEq0"),a=i.n(r);function s(t){return t.map(t=>Object(n.a)({},t,{alias:t.alias,type:"simple",layout:"vertical",corner:"circle",theme:"theme",align:"left",imgOpt:{src:a()(t.imageUrl,"!520x0.jpg"),corner:"circle"},titleOpt:{vMargin:0,hMargin:0,titleFontSize:13,titleFontWeight:400,titleExtraStyle:{height:"34px"},title:t.title,bgColor:"transparent"},priceOpt:{price:(t.price/100).toFixed(2),tagGap:2,fontSize:18},isTagsShow:!0,tagsOpt:{list:((null==t?void 0:t.showTags)||[]).map(t=>({label:t}))}}))}},a0gO:function(t,e,i){var n=this&&this.__createBinding||(Object.create?function(t,e,i,n){void 0===n&&(n=i),Object.defineProperty(t,n,{enumerable:!0,get:function(){return e[i]}})}:function(t,e,i,n){void 0===n&&(n=i),t[n]=e[i]}),r=this&&this.__exportStar||function(t,e){for(var i in t)"default"===i||Object.prototype.hasOwnProperty.call(e,i)||n(e,t,i)};Object.defineProperty(e,"__esModule",{value:!0}),r(i("BKL7"),e)},cibE:function(t,e,i){var n=i("Sipi"),r=(localStorage,"estimated-arrival-time-cache");e.a={get:()=>{var t;if(t=Object(n.b)(r)){var{data:e,expires:i}=t;if(i>Date.now())return e}return null},set:t=>{var e={data:t,expires:Date.now()+864e5};Object(n.d)(r,e)}}},iTEc:function(t,e,i){i.d(e,"a",function(){return l});var n=i("OK7I"),r=i.n(n),a=i("KEq0"),s=i.n(a),o=i("9DIb"),c=i.n(o),u=r()(8);function l(t,e){return t.map((t,i)=>{var n=c()(t),r="g."+e+"~recommend_fixed~"+(i+1)+"~"+u,a={goods_id:n.id+"",item_id:n.id,item_type:"groupon",banner_id:r,component:"recommend_fixed",recommend_name:"更多精选商品",component_id:"",alg:n.algs||""};return n.price=(+n.minPrice/100).toFixed(2),n.joinNum&&(n.showTitleTag=!0,n.titleTagText=n.joinNum+"人拼团价"),{bannerId:r,loggerParams:a,alias:n.alias,type:"simple",layout:"vertical",corner:"rect",align:"left",imgOpt:{src:s()(n.imageUrl,"!520x0.jpg"),fill:"aspectFit"},titleOpt:{vMargin:0,hMargin:0,titleFontSize:13,titleFontWeight:400,titleExtraStyle:{height:"34px"},title:n.title,titleTags:[{type:"text",text:n.joinNum+"人拼团价"}],bgColor:"transparent"},priceOpt:{fontSize:18,price:(+n.minPrice/100).toFixed(2),tagGap:2}}})}},"j1X+":function(t,e,i){var n=i("eijD"),r=i("cibE"),a=i("7lfQ"),s=i("U6vv"),o=null,c=function(){var t=Object(n.a)(function*(){var t,e,i=yield(void 0===t&&(t="amap"),void 0===e&&(e=3e3),new Promise((i,n)=>{var r;null==(r=o)||r.process.invokePipe("tryLocation",{success:(e,n)=>{var r="amap"===t?{lat:n.latitude,lng:n.longitude}:{lat:e.lat,lng:e.lng};i(r)},fail:()=>{n()}}),setTimeout(()=>{n()},e)}));if(i){var n,a=yield(n=i,Object(s.a)(n)),{countryId:c,countryName:u,provinceId:l,provinceName:d,cityId:p,cityName:h,countyId:m,countyName:g}=a,v=c?{province:{code:"900000",name:"海外"},city:{code:String(c),name:u},county:{code:"",name:""}}:{province:{code:String(l),name:d},city:{code:String(p),name:h},county:{code:String(m),name:g}};return v.latitude=i.lat,v.longitude=i.lng,r.a.set(v),v}});return function(){return t.apply(this,arguments)}}();e.a={init:t=>{o=t},destroyed:()=>{o=null},getCurrentRegion:c,authorizeLocation:()=>Object(a.b)("scope.userLocation")}},jzOx:function(t,e,i){i.d(e,"a",function(){return m});var n=i("Fcif"),r=i("Shdd"),a=i("+66q"),s={getters:{presaleProgressOpt(){var t,e,{isDeposit:i,isEnd:n}=(null==(t=this.goodsActivity)?void 0:t.presale)||{},r=i&&!n;if(!r)return{show:r};var{currentActivity:s={}}=this,o=["付定金","付尾款","发货"],c="预售流程";return s.type===a.k.HELP_DEPOSIT_EXPANSION&&(o.splice(1,0,"邀请好友助力"),c="活动流程"),{show:r,presale:null==(e=this.goodsActivity)?void 0:e.presale,title:c,progressText:o}}}},o=i("xers"),c=i.n(o),u={getters:{actDetailOpt(){var t,{name:e="",phone:i="",kdtId:n=0}=this.shopBaseInfo;return{show:!c()(this.currentActivity||{}),goodsPriceInfo:this.goodsPriceInfo,currentActivity:this.currentActivity,goodsTitle:(null==(t=this.goodsBaseInfo)?void 0:t.title)||"",goodsActivity:this.goodsActivity,theme:this.theme||{},shopName:e,shopPhone:i,kdtId:n}}}},l={getters:{newProductLaunchOpt(){return{show:Object.keys(this.umpActivity||{}).some(t=>"productLaunch"===t),goodsActivity:this.goodsActivity,umpActivity:this.umpActivity,themeVars:this.themeVars,theme:this.theme,env:this.env}}}},d=i("9ZMt");var p=i("VmHG"),h=[s,u,l].reduce((t,e)=>Object(r.c)(t,e),{});function m(t){return Object(p.a)({state:()=>Object(n.a)({},function(){var{theme:t={},shopBaseInfo:e={},goodsBaseInfo:i={},goodsPriceInfo:n={},goodsActivity:r={},env:a={},umpActivityData:{currentActivity:s={},umpActivity:o={}}={}}=d.default.getGlobal("GOODS_DATA")||{};return{goodsActivity:r,goodsPriceInfo:n,currentActivity:s,goodsBaseInfo:i,shopBaseInfo:e,theme:t,umpActivity:o,env:a}}(),h.state),getters:Object(n.a)({},h.getters),actions:Object(n.a)({},{},h.getActions(t))})}},kAlr:function(t,e,i){i.d(e,"a",function(){return r});var n=i("US/N"),r=(t,e)=>Object(n.default)({path:"/wscshopcore/top-bar/get-top-bar-setting.json",method:"GET",query:{kdt_id:t,offlineId:e},withCredentials:!0})},mh02:function(t,e,i){i.d(e,"b",function(){return s}),i.d(e,"a",function(){return o});var n=i("9ZMt"),r=i("lCVF"),a=i.n(r);function s(t){if(Array.isArray(t)){if(0===t.length)return"";var e=Math.min.apply(null,t),i=Math.max.apply(null,t);return e===i?a()(e):a()(e)+"-"+a()(i)}return""}function o(){var t=0,e=0;try{({top:t=0,bottom:e=0}=n.default.$native.getMenuButtonBoundingClientRect()||{})}catch(t){}return{top:t,bottom:e}}},nqrh:function(t,e,i){e.a={props:{list:{type:Array,default:()=>[]},themeColors:Object,layout:{type:Number,default:0},sizeType:{type:Number,default:0},showTitle:{type:Boolean,default:!0},showSubTitle:Boolean,showPrice:{type:Boolean,default:!0},showPriceLabel:Boolean,showUmpAmbience:Boolean,showOriginPrice:Boolean,showBuyButton:{type:Boolean,default:!0},buyButtonType:{type:Number,default:1},showSoldNum:{type:Boolean,default:!1},showCornerMark:Boolean,openSwipePagination:Boolean,swipeLoadMaxTimes:{type:Number,default:999999},cornerMarkType:{type:Number,default:0},cornerMarkImage:{type:String,default:""},imageRatio:{type:Number,default:1},imageFillStyle:{type:Number,default:2},buttonText:String,pageMargin:{type:Number,default:16},goodsMargin:{type:Number,default:8},textStyleType:{type:Number,default:1},textAlignType:{type:String,default:"left"},borderRadiusType:{type:Number,default:2},moreUrl:String,showMoreButton:Boolean,moreButtonType:{type:Number,default:1},uniqueKey:{type:String,default:""},showProgressInfo:Boolean,showStockNum:Boolean,processBarType:Number,showCountdown:Boolean,countdownStatus:Number,currentCountdown:Object,layoutConfig:Object,isSkyline:Boolean}}},poDo:function(t,e,i){i.d(e,"c",function(){return n}),i.d(e,"a",function(){return r}),i.d(e,"d",function(){return a}),i.d(e,"b",function(){return s});var n=(t,e)=>{var i={};switch(t){case"view":i={et:"view",ei:"view",en:"商品曝光",params:e};break;case"open_goods":i={et:"click",ei:"open_goods",en:"打开商品详情",params:e};break;case"click_buy":i={et:"click",ei:"click_buy",en:"点击购买",params:e};break;case"click_content":i={et:"click",ei:"click_content",en:"组件点击",params:e};break;case"logger":i=e;}return i},r={coupon:(t,e)=>(e.item_id=t.activityId,e),note:(t,e)=>(e.item_id=t.noteId,e)},a=t=>!!t.viewObserver,s=(t,e)=>{var i=new Date(t),n=e||"YYYY-MM-DD HH:mm",r=i.getFullYear(),a=i.getMonth()+1,s=i.getDate(),o=i.getHours(),c=i.getMinutes(),u={YYYY:r,MM:a=a>=10?a:"0"+a,DD:s=s>=10?s:"0"+s,HH:o=o>=10?o:"0"+o,mm:c=c>=10?c:"0"+c};return n.replace(/\[([^\]]+)]|Y{2,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,t=>u[t])}},pvGL:function(t,e,i){var n=i("Fcif"),r=i("VmHG"),a={},s={},o=function(t){return{handleCachierChange(e){t.data.payWaysData=Object(n.a)({},t.data.payWaysData||{},{payWay:e});var{payChannels:i}=t.data;"PRIOR_USE"!==e&&i&&(this.priorUseExtra=this.getPriorUseExtra(i)),"INSTALMENT"!==e&&(this.instalmentExtra={}),"PRIOR_USE"===e&&(this.priorUseExtra={IS_SELECTED_PRIOR_USE_PAY_WAY:1})},updatePayWay(e){t.event.emit("payWaysData:update",e)},installmentSet(e){this.instalmentExtra=e,t.event.emit("installment:selected")},handlePriorUseTipsClick(){t.event.emit("sku:hide"),t.event.emit("payWaysData:update",{show:!0})}}},c=i("tS13"),u={canPriorUse(){var{price:t={max:[]}}=this.priorUse||{};return this.sumPrice<=t.max[0]&&this.sumPrice>0},priorUse(){return this.payChannels&&this.payChannels.find(t=>"PRIOR_USE"===t.payChannel)},installment(){return this.payChannels&&this.payChannels.find(t=>"INSTALMENT"===t.payChannel)},sumPrice(){return this.price*this.selectedNum},unselected(){var{tree:t=[]}=this.sku,e=t.find(t=>!this.selectedSku[t.kS]);return!!e&&e.k},showInstallment(){return this.installment&&this.skuScene!==c.c.ADD_CART},showPriorUseTips(){return!this.supportSkuDirectOrder&&!this.showCouponTips&&"PRIOR_USE"===this.payWaysData.payWay}},l=i("AGZf"),d=i("ONqW"),p=i("US/N"),h=i("uzJ0"),m=i.n(h),g=i("NHEX"),v=i.n(g),f=[{state:{},getters:{},actions:{}},{state:{priorUseExtra:{},instalmentExtra:{},skuScene:"",installmentList:[{period:1,periodStr:"分1期（无手续费）",priceStr:"先买后还"}],requestData:{},curPeriod:null,isGrey:!1,cache:{},payWaysData:{},kdtId:0,payChannels:[],sku:{},selectedSku:{},goods:{},selectedNum:1,skuUnselected:!1,price:0,installmentRate:0,baseInstallmentRate:0,updating:!1,supportSkuDirectOrder:!1,payWayData:[],goodsId:null,showCouponTips:!1},getters:u,actions:{getPriorUseExtra(t){var e=t.find(t=>t.recommend);return e&&"PRIOR_USE"===e.payChannel?{IS_SELECTED_PRIOR_USE_PAY_WAY:0}:{}},setPriorUseExtra(t){t&&(this.priorUseExtra=this.getPriorUseExtra(t))},setGoogds(t){this.goods=t,this.goodsId=t.id},setPayWayData(t){var{priorUseExtra:e,instalmentExtra:i}=this,r=Object(n.a)({},t);return e&&(r.extra=Object(n.a)({},r.extra,e)),i&&(r.commonExtra=Object(n.a)({},r.commonExtra,i)),r},handlePayWayChange(t){this.updating||(this.updating=!0,setTimeout(()=>{this.updating=!1,"PRIOR_USE"===t&&this.updateCommit()},200),"installment"!==t&&this.notInstallment())},handleSkuSelected(t){this.selectedSku=t.selectedSkuComb||{},this.unselected&&this.updatePayWay({payWay:""})},handleSkuNumChange(t){this.selectedNum=t,this.onChangeNum()},onChangeNum(){this.installmentList.forEach(t=>{1!==t.period&&(t.priceStr="￥"+m()(String(t.price*this.selectedNum))+"/期")})},validatePayWays:t=>Promise.resolve(t),updatePayWays(t){if(this.skuScene=t.skuScene,this.price=v()(t,"priceBlock.price"),this.showInstallment){var{selectedSkuComb:e}=t,{list:i}=this.sku;if(this.skuUnselected=!e&&i&&i.length,this.installmentUpdate(),this.curPeriod){var n=this.isFreeInterest&&3===this.curPeriod?0:this.baseInstallmentRate;t.pluginsResult.installment={period:this.curPeriod,rate:n}}}return Promise.resolve(t)},updateCommit(){var t=this.canPriorUse?0:-1;this.priorUseExtra={IS_SELECTED_PRIOR_USE_PAY_WAY:"PRIOR_USE"===this.payWaysData.payWay&&this.canPriorUse?1:t}},onSelected(t){this.curPeriod===t.period?this.curPeriod=this.installmentRate=null:(this.curPeriod=t.period,this.installmentRate=this.baseInstallmentRate),this.installmentSet({installmentRate:this.installmentRate,selectedInstallmentPeriod:this.curPeriod})},selectType(t){var e;if(!this.updating){if(this.updating=!0,setTimeout(()=>{this.updating=!1},200),this.notInstallment(),"PRIOR_USE"===t){var{price:i={}}=this.priorUse||{},{min:n,max:r}=i;if(this.sumPrice>r[0])return Object(l.a)(r[1]);if(this.sumPrice<n[0])return Object(l.a)(n[1]);if(this.unselected)return Object(l.a)("请选择"+this.unselected)}t===this.payWaysData.payWay&&(t=""),this.updatePayWay({payWay:t}),this.updateCommit(),this.log({ei:"wsc_g_pay_channels_select_click",en:"商详购买方式先用后付/有赞分期选择",params:{channel:null==(e=this.payWaysData)?void 0:e.payWay}})}},resolveResponse(t){var e=[this.installmentList[0]],{instalmentPrices:i,isGrey:n,installmentRate:r}=t;Object.entries(i).forEach(t=>{var[i,n]=t;e.push({period:+i,price:n,periodStr:"分"+ +i+"期（含手续费）",priceStr:"￥"+m()(String(n*this.selectedNum))+"/期"})}),this.installmentList=e.sort((t,e)=>t.period-e.period),this.isGrey=n,this.baseInstallmentRate=this.installmentRate=r},installmentUpdate(){if(!this.isRequesting&&this.showInstallment){var t=this.price;if(!this.cache[t])return this.isRequesting=!0,Object(p.default)({path:"/wscshop/sku/installment-price.json",data:{goodsId:this.goodsId,kdtId:this.kdtId,price:this.price}}).then(e=>{this.cache[t]=JSON.stringify(e),this.resolveResponse(e),this.isRequesting=!1}).catch(()=>{this.isRequesting=!1});var e=JSON.parse(this.cache[t]);this.resolveResponse(e)}},notInstallment(){this.installmentSet({selectedInstallmentPeriod:void 0,installmentRate:void 0})},log(t){var{ei:e,en:i,params:r={}}=t;Object(d.a)().log({et:"custom",ei:e,en:i,params:Object(n.a)({goodsId:this.goodsId},r)})}}}].reduce((t,e)=>{return void 0===(i=t)&&(i={}),void 0===(r=e)&&(r={}),{state:Object(n.a)({},i.state,r.state),getters:Object(n.a)({},i.getters,r.getters),actions:Object(n.a)({},i.actions,r.actions)};var i,r},{});e.a=t=>Object(r.a)({state:()=>Object(n.a)({},f.state,a),getters:Object(n.a)({},f.getters,s),actions:Object(n.a)({},f.actions,o(t))})},ub5p:function(t,e,i){i.d(e,"a",function(){return p});var n=i("Fcif"),r=i("Shdd"),a={getters:{couponIntroOpt(){return{skuCouponIntroDetail:this.goodsActivity&&this.goodsActivity.virtualCoupon&&this.goodsActivity.virtualCoupon.spuExtraModel,showCouponIntro:this.goodsBaseInfo.isVirtualCoupon&&!(this.goodsSkuData.goods&&this.goodsSkuData.goods.list&&this.goodsSkuData.goods.list.length)&&this.goodsActivity&&this.goodsActivity.virtualCoupon&&this.goodsActivity.virtualCoupon.spuExtraModel}}}},s=i("NHEX"),o=i.n(s),c={state:{showVirtualTicketIntro:!0},getters:{ecardIntroOpt(){return{ecardRules:o()(this.goodsActivity,"virtualTicket.ecardRules",[]),ecardInstructions:o()(this.goodsActivity,"virtualTicket.ecardInstructions",[]),show:this.goodsBaseInfo.isVirtualTicket&&this.showVirtualTicketIntro}}},getActions:()=>({hideVirtualTicketIntro(){this.showVirtualTicketIntro=!1}})},u={goodsBaseInfo:{},goodsActivity:{},goodsSkuData:{},themeCSS:"",pageStyleCSS:"",goodsMetaInfo:{}},l=i("VmHG"),d=[a,c].reduce((t,e)=>Object(r.c)(t,e),{});function p(t){return Object(l.a)({state:()=>Object(n.a)({},u,d.state),getters:Object(n.a)({},d.getters),actions:Object(n.a)({},{},d.getActions(t))})}},"x/ZN":function(t,e,i){var n=i("US/N");e.a={getTimelinessInfo:t=>Object(n.default)({path:"/wscgoods/detail-api/logistics-timeliness-info.json",method:"GET",data:t}),inWhiteList:()=>Object(n.requestUseCdn)({path:"/wscgoods/detail-api/isInCPGray.json",data:{key:"estimated_arrival"}})}}};
},{isPage:false,isComponent:false,currentFile:'packages/goods-main/c.js'});$gwx66_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_0 || [];
function gz$gwx66_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[1])
Z([[6],[[7],[3,'classes']],[3,'root']])
Z(z[6])
Z([[7],[3,'itemStyle']])
Z([[9],[[9],[[9],[[9],[[8],'tap',[[8],'en',[1,'click']]],[[8],'touchstart',[[8],'en',[1,'onTouchStart']]]],[[8],'touchmove',[[8],'en',[1,'onTouchMove']]]],[[8],'touchend',[[8],'en',[1,'onTouchEnd']]]],[[8],'touchcancel',[[8],'en',[1,'onTouchEnd']]]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'image']],[[7],[3,'src']]])
Z([[2,'&&'],[[7],[3,'innerShow']],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'video']]])
Z(z[0])
Z([3,'videoPlayer'])
Z([[6],[[7],[3,'item']],[3,'poster']])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([[7],[3,'videoStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_0=true;
var x=['./packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_0_1()
var oB=_mz(z,'a',['bind:_init',0,'bind:tap',1,'bind:touchcancel',1,'bind:touchend',2,'bind:touchmove',3,'bind:touchstart',4,'class',5,'customClass',6,'customStyle',7,'data-t',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,10,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,11,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'b',['bind:_init',12,'data-ref',1,'poster',2,'src',3,'style',4],[],e,s,gg)
_(oD,fE)
}
xC.wxXCkey=1
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.wxml'] = [$gwx66_XC_0, './packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.wxml'];else __wxAppCode__['packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.wxml'] = $gwx66_XC_0( './packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.wxml' );
	;__wxRoute = "packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.js";define("packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("u37k",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{u37k:function(e,t,i){i.r(t);var o,a,s,m,r,c,h=i("Fcif"),l=i("m6kV"),n=i("wSeO"),v=i("BZkp"),g=i("Zqpg"),u=i("8Ggg"),d=Object(l.a)("image-preview-swipe-item"),p=Object(u.c)(),b={name:"image-preview-swipe-item",options:{virtualHost:!0},mixins:[Object(g.a)({relation:Object(n.b)("swipe")})],props:{customStyle:{type:Object,default:()=>({})},innerShow:Boolean,src:String,item:{type:Object,default:()=>({})},active:Boolean,rootWidth:Number,rootHeight:Number,minZoom:{type:[Number,String],default:1/3},maxZoom:{type:[Number,String],default:3},disableZoom:Boolean,showMenuByLongpress:Boolean},logicData:()=>({size:0,offset:0,vertical:!1,state:{scale:1,moveX:0,moveY:0,moving:!1,zooming:!1,imageRatio:0,displayWidth:0,displayHeight:0}}),computed:{classes(){var{vertical:e}=this;return{root:""+d("swipe-item"),image:""+d("image",{vertical:e})}},videoStyle:()=>({width:"100%"}),itemStyle(){var{size:e,vertical:t,customStyle:i}=this,o=Object(h.a)({},i);return e&&(o.visibility="visible",o[t?"height":"width"]=e+"px"),this.offset&&(o.transform="translate"+(t?"Y":"X")+"("+this.offset+"px)"),o},imageStyle(){var{state:e,size:t,rootWidth:i,rootHeight:o}=this,{scale:a,moveX:s,moveY:m,moving:r,zooming:c,imageRatio:h}=e,l={transitionDuration:c||r?"0s":".3s",width:(t||i||0)+"px",height:(h*t||o||0)+"px"};if(1!==a){var n=s/a,g=m/a;l.transform="scale("+a+", "+a+") translate("+n+"px, "+g+"px)"}return Object(v.k)(l)},maxMoveX(){var{state:e,rootWidth:t,rootHeight:i,vertical:o}=this;if(e.imageRatio){var a=o?i/e.imageRatio:t;return Math.max(0,(e.scale*a-t)/2)}return 0},maxMoveY(){var{state:e,rootWidth:t,rootHeight:i,vertical:o}=this;if(e.imageRatio){var a=o?i:t*e.imageRatio;return Math.max(0,(e.scale*a-i)/2)}return 0}},watch:{active(e){e||this.resetScale()}},mounted(){this.hasMounted=!0},methods:{setScale(e){var{state:t,minZoom:i,maxZoom:o}=this;t.scale=Object(u.b)(e,+i,+o),this.$emit("scale",{scale:t.scale})},toggleScale(){var{state:e}=this,t=e.scale>1?1:2;this.setScale(t),e.moveX=0,e.moveY=0},onTouchStart(e){var{touches:t}=e,{offsetX:i}=p,{state:r}=this;p.start(e),o=r.moveX,a=r.moveY,c=new Date,r.moving=1===t.length&&1!==r.scale,r.zooming=2===t.length&&!i,r.zooming&&(s=r.scale,m=Object(u.a)(e.touches))},onTouchMove(e){var{touches:t}=e,{state:i,disableZoom:r}=this;if(p.move(e),i.moving||i.zooming,i.moving){var{deltaX:c,deltaY:h}=p,{maxMoveX:l,maxMoveY:n}=this,v=c+o,g=h+a;i.moveX=Object(u.b)(v,-l,l),i.moveY=Object(u.b)(g,-n,n)}if(i.zooming&&2===t.length&&!r){var d=Object(u.a)(t),b=s*d/m;this.setScale(b)}},checkTap(){var{offsetX:e,offsetY:t}=p,i=new Date-c;e<10&&t<10&&i<250&&(r?(clearTimeout(r),r=null,this.disableZoom||this.toggleScale()):r=setTimeout(()=>{this.$emit("tapEnd"),r=null},250))},resetScale(){this.setScale(1),this.state.moveX=0,this.state.moveY=0},onTouchEnd(e){if(!this.item||"video"!==this.item.type){var{state:t}=this;if((t.moving||t.zooming)&&(!0,t.moving&&o===t.moveX&&a===t.moveY&&!1,!e.touches.length)){var{maxMoveX:i,maxMoveY:m}=this;t.zooming&&(t.moveX=Object(u.b)(t.moveX,-i,i),t.moveY=Object(u.b)(t.moveY,-m,m),t.zooming=!1),t.moving=!1,o=0,a=0,s=1,t.scale<1&&this.resetScale()}this.checkTap(),p.reset()}},onLoad(e){var{width:t,height:i}=e.detail,{state:o}=this;o.imageRatio=i/t,this.$emit("onLoad",{width:t,height:i})},click(e){e&&e.stopPropagation&&e.stopPropagation(),this.$emit("click")}},ud:!0},f=i("9ZMt");t.default=f.default.component(b)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.js'});require("packages/goods-main/@y-open/vt/dist/image-preview-swipe-item/index.js");$gwx66_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_1 || [];
function gz$gwx66_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_1=true;
var x=['./packages/goods-main/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/index.wxml'] = [$gwx66_XC_1, './packages/goods-main/index.wxml'];else __wxAppCode__['packages/goods-main/index.wxml'] = $gwx66_XC_1( './packages/goods-main/index.wxml' );
	;__wxRoute = "packages/goods-main/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/index.js";define("packages/goods-main/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
Page({})
},{isPage:true,isComponent:true,currentFile:'packages/goods-main/index.js'});require("packages/goods-main/index.js");$gwx66_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_2 || [];
function gz$gwx66_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[2])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[6])
Z([3,'guarantee-pop__container'])
Z([[7],[3,'time']])
Z([3,'guarantee-pop__content hide-scrollbar'])
Z([[7],[3,'lifeCycle']])
Z([[7],[3,'loading']])
Z(z[0])
Z([3,'item'])
Z([[7],[3,'items']])
Z([3,'key'])
Z(z[0])
Z(z[1])
Z([[7],[3,'item']])
Z([[8],'onClick',[[8],'en',[1,'clickItem']]])
Z([[7],[3,'docs']])
Z([3,'guarantee-pop__footer'])
Z(z[1])
Z([[8],'tap',[[8],'en',[1,'onShowEffective']]])
Z(z[0])
Z([3,'arrow'])
Z([[7],[3,'hasPaid']])
Z([[6],[[7],[3,'docs']],[3,'declare_2021']])
Z(z[0])
Z(z[1])
Z(z[29])
Z([[8],'close',[[8],'en',[1,'onCloseDeclare']]])
Z([[7],[3,'showDeclare']])
Z([[2,'+'],[[7],[3,'zIndex']],[1,1]])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'docs']],[3,'effective']])
Z([[8],'close',[[8],'en',[1,'onCloseEffective']]])
Z([[7],[3,'showEffective']])
Z(z[35])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'docs']],[3,'pickup']])
Z([[8],'close',[[8],'en',[1,'onClosePickup']]])
Z([[6],[[7],[3,'docs']],[3,'icon']])
Z([[7],[3,'showPickup']])
Z(z[35])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'docs']],[3,'damageSubsidy']])
Z([[8],'close',[[8],'en',[1,'onCloseDamageSubsidy']]])
Z(z[46])
Z([[7],[3,'showDamageSubsidy']])
Z(z[35])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'docs']],[3,'beautyRights']])
Z([[8],'close',[[8],'en',[1,'onCloseBeautyRights']]])
Z(z[46])
Z([[7],[3,'showBeautyRights']])
Z(z[35])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'docs']],[3,'eatRights']])
Z([[8],'close',[[8],'en',[1,'onCloseEatRights']]])
Z(z[46])
Z([[7],[3,'showEatRights']])
Z(z[35])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_2=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_2_1()
var oH=_n('view')
var oJ=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeable',1,'data-t',2,'position',3,'round',4,'show',5,'zIndex',6],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,8,e,s,gg)){lK.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',9,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,10,e,s,gg)){tM.wxVkey=1
}
var eN=_n('view')
_rz(z,eN,'class',11,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,12,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,13,e,s,gg)){oP.wxVkey=1
var xQ=_n('b')
_rz(z,xQ,'bind:_init',14,e,s,gg)
_(oP,xQ)
}
else{oP.wxVkey=2
var oR=_v()
_(oP,oR)
var fS=function(hU,cT,oV,gg){
var oX=_mz(z,'d',['bind:_init',18,'bind:onClick',1,'content',2,'data-t',3,'docs',4],[],hU,cT,gg)
_(oV,oX)
return oV
}
oR.wxXCkey=4
_2z(z,16,fS,e,s,gg,oR,'item','index','key')
}
bO.wxXCkey=1
oP.wxXCkey=1
oP.wxXCkey=3
oP.wxXCkey=3
_(aL,eN)
var lY=_n('view')
_rz(z,lY,'class',23,e,s,gg)
var t1=_mz(z,'view',['bind:tap',24,'data-t',1],[],e,s,gg)
var e2=_mz(z,'c',['bind:_init',26,'name',1],[],e,s,gg)
_(t1,e2)
_(lY,t1)
var aZ=_v()
_(lY,aZ)
if(_oz(z,28,e,s,gg)){aZ.wxVkey=1
}
aZ.wxXCkey=1
_(aL,lY)
tM.wxXCkey=1
_(lK,aL)
}
lK.wxXCkey=1
lK.wxXCkey=3
_(oH,oJ)
var cI=_v()
_(oH,cI)
if(_oz(z,29,e,s,gg)){cI.wxVkey=1
var b3=_mz(z,'e',['bind:_init',30,'bind:close',1,'content',2,'data-t',3,'value',4,'zIndex',5],[],e,s,gg)
_(cI,b3)
}
var o4=_mz(z,'f',['bind:_init',36,'bind:close',1,'content',2,'data-t',3,'value',4,'zIndex',5],[],e,s,gg)
_(oH,o4)
var x5=_mz(z,'g',['bind:_init',42,'bind:close',1,'content',2,'data-t',3,'icon',4,'value',5,'zIndex',6],[],e,s,gg)
_(oH,x5)
var o6=_mz(z,'h',['bind:_init',49,'bind:close',1,'content',2,'data-t',3,'icon',4,'value',5,'zIndex',6],[],e,s,gg)
_(oH,o6)
var f7=_mz(z,'i',['bind:_init',56,'bind:close',1,'content',2,'data-t',3,'icon',4,'value',5,'zIndex',6],[],e,s,gg)
_(oH,f7)
var c8=_mz(z,'j',['bind:_init',63,'bind:close',1,'content',2,'data-t',3,'icon',4,'value',5,'zIndex',6],[],e,s,gg)
_(oH,c8)
cI.wxXCkey=1
cI.wxXCkey=3
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.wxml'] = [$gwx66_XC_2, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.wxml'] = $gwx66_XC_2( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.js";define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aXv7",Object.assign({},require("~/v.js").modules,{aXv7:function(e,t,i){i.r(t);var s=i("US/N"),a=i("9ZMt"),o=[{key:"persional_customer_service",title:"专属客服",content:"点击订单详情页-放心购客服，快速解决售后问题。"},{key:"priority_claims",title:"先行赔付",content:"若发生商品为过期/三无商品、商品描述与实物不符、与商家发生运费争议等情况，消费者在15天内发起申请并提供有效凭证，可享受先行赔付",event:"showDeclare"}],r={props:{value:{type:Boolean,default:!1},kdtId:{type:[String,Number],required:!0},itemId:{type:Number},orderNo:{type:String},type:{type:String,required:!0},zIndex:{type:Number,default:100},lifeCycle:{type:Object,default:null},alias:{type:String},pageSource:{type:String,required:!1,default:"STANDARD"},featureKeys:{type:Array,required:!1,default:()=>[]},orderCreateTime:{type:Number,default:0},hasPaid:Boolean,tpKey:{type:String,required:!1,default:""},tpVersion:{type:Number,required:!1,default:1},uuid:String},data:()=>({showDetail:!1,showDeclare:!1,showEffective:!1,items:[],showPickup:!1,showDamageSubsidy:!1,showBeautyRights:!1,showEatRights:!1,loading:!1,fetched:!1,time:0,docs:{},logoAddYouzan:!1}),computed:{logo(){var e,t,i;return this.logoAddYouzan?"//b.yzcdn.cn/guarantee/youzan-fangxin-green.png":(null==(e=this.docs)||null==(t=e.icon)||null==(i=t.logo)?void 0:i.iconShortTextGreen)||"//b.yzcdn.cn/security/fangxin-green.svg"},bottomLogo(){var e,t,i;return(null==(e=this.docs)||null==(t=e.icon)||null==(i=t.logo)?void 0:i.copyright)||"//b.yzcdn.cn/security/fangxin-green.svg"}},watch:{value(e){this.fetched||!0!==e||(this.loading=!0,("detail"===this.type?Object(s.default)({path:"/wscassets/api/security/guarantee/fetchDetailProps3",method:"POST",data:{alias:this.alias,pageSource:this.pageSource,featureKeys:this.featureKeys.map(e=>e.key),orderCreateTime:this.orderCreateTime,kdtId:this.kdtId,tpKey:this.tpKey,tpVersion:this.tpVersion,isFxg:!0}}):Object(s.default)({path:"/wscassets/api/security/guarantee/fetchOrderProps3",method:"POST",data:{orderNo:this.orderNo,kdtId:this.kdtId,orderCreateTime:this.orderCreateTime,featureKeys:this.featureKeys.map(e=>e.key),isFxg:!0}})).then(e=>{this.docs=e.docs;var t={priority_claims:"showDeclare",principal_cert_type:{url:"https://h5.youzan.com/wscassets/shopinfo?kdt_id="+((null==e?void 0:e.kdtId)||this.kdtId)+"&no_btn=1&no_footer=1"},quality_guarantee_satisfy:{url:"https://h5.youzan.com/wscassets/shopinfo?kdt_id="+((null==e?void 0:e.kdtId)||this.kdtId)+"&no_btn=1&no_footer=1"},free_pickup_return:"showPickup",damage_subsidy:"showDamageSubsidy",beauty_rights:"showBeautyRights",eat_rights:"showEatRights"};this.items=((null==e?void 0:e.securedFeatureList)||[]).map(e=>{var i,s;return{key:e.featureKey,title:e.featureDesc,content:e.featureContent,event:null!=(i=t[e.featureKey])&&i.url?"url":t[e.featureKey],url:null==(s=t[e.featureKey])?void 0:s.url}}),this.time=null==e?void 0:e.securedDurationTime,this.fetched=!0,this.loading=!1}).catch(()=>{this.items=o,this.fetched=!1,this.loading=!1}))}},created(){},methods:{onClose(){this.$emit("close")},onCloseDetail(){this.showDetail=!1},onCloseDeclare(){this.showDeclare=!1},onCloseEffective(){this.showEffective=!1},onClosePickup(){this.showPickup=!1},onCloseDamageSubsidy(){this.showDamageSubsidy=!1},onShowEffective(){this.showEffective=!0},onCloseBeautyRights(){this.showBeautyRights=!1},onCloseEatRights(){this.showEatRights=!1},clickItem(e){"url"===e.event?a.default.navigate({url:e.url,type:"navigateTo"}):this[e.event]=!0},goHelp(){a.default.navigate({url:"https://h5.youzan.com/v3/help/online/mars/index?from_biz=wsc&from_scene=youzandanbao",type:"navigateTo"})}},ud:!0};t.default=a.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.js'});require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/GuaranteePop.js");$gwx66_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_3 || [];
function gz$gwx66_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'initialShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'closeable']])
Z([[4],[[5],[[5],[1,'yz_action-sheet']],[[7],[3,'popupClass']]]])
Z([[7],[3,'customStyle']])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'show']])
Z([3,'yz_action-sheet__title'])
Z([[7],[3,'title']])
Z([3,'title'])
Z([[7],[3,'showClose']])
Z(z[1])
Z(z[2])
Z([3,'yz_action-sheet__close'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z([3,'cross'])
Z([[2,'||'],[[7],[3,'buttonText']],[[7],[3,'useBottomSlot']]])
Z([[7],[3,'useBottomSlot']])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_3=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/YzActionSheet.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_3_1()
var o0=_v()
_(r,o0)
if(_oz(z,0,e,s,gg)){o0.wxVkey=1
var cAB=_mz(z,'a',['bind:_init',1,'bind:close',1,'closeable',2,'customClass',3,'customStyle',4,'data-t',5,'position',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var lCB=_n('view')
_rz(z,lCB,'class',10,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,11,e,s,gg)){aDB.wxVkey=1
}
else{aDB.wxVkey=2
var eFB=_n('slot')
_rz(z,eFB,'name',12,e,s,gg)
_(aDB,eFB)
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,13,e,s,gg)){tEB.wxVkey=1
var bGB=_mz(z,'b',['bind:_init',14,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(tEB,bGB)
}
aDB.wxXCkey=1
tEB.wxXCkey=1
tEB.wxXCkey=3
_(cAB,lCB)
var oHB=_n('slot')
_(cAB,oHB)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,19,e,s,gg)){oBB.wxVkey=1
var xIB=_v()
_(oBB,xIB)
if(_oz(z,20,e,s,gg)){xIB.wxVkey=1
var oJB=_n('slot')
_rz(z,oJB,'name',21,e,s,gg)
_(xIB,oJB)
}
xIB.wxXCkey=1
}
oBB.wxXCkey=1
_(o0,cAB)
}
o0.wxXCkey=1
o0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/YzActionSheet.wxml'] = [$gwx66_XC_3, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/YzActionSheet.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/YzActionSheet.wxml'] = $gwx66_XC_3( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/YzActionSheet.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/YzActionSheet";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/YzActionSheet.js";define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/YzActionSheet.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("y+ri",Object.assign({},require("~/v.js").modules,{"y+ri":function(t,o,e){e.r(o);var l={props:{show:Boolean,title:String,showClose:Boolean,buttonText:String,popupClass:String,customStyle:String,bodyStyle:{type:String,value:""},scroll:{type:Boolean,default:!0},closeOnConfirm:{type:Boolean,default:!0},useBottomSlot:Boolean,themeColors:{type:Object,default:()=>{}},closeable:{type:Boolean,default:!0}},data:()=>({initialShow:!1}),computed:{themeStyle(){var t,o;return"background: "+((null==(t=this.themeColors)?void 0:t["main-bg"])||"#f44")+"; color: "+((null==(o=this.themeColors)?void 0:o["main-text"])||"#fff")}},watch:{show(t){t&&!this.initialShow&&(this.initialShow=!0)}},methods:{onClose(){this.$emit("close")},onConfirm(){this.$emit("confirm"),this.closeOnConfirm&&this.onClose()}},ud:!0},i=e("9ZMt");o.default=i.default.component(l)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/YzActionSheet.js'});require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/YzActionSheet.js");$gwx66_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_4 || [];
function gz$gwx66_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([[6],[[7],[3,'content']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_4=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_4_1()
var cLB=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,10,e,s,gg)){hMB.wxVkey=1
var oNB=_v()
_(hMB,oNB)
if(_oz(z,11,e,s,gg)){oNB.wxVkey=1
}
oNB.wxXCkey=1
}
hMB.wxXCkey=1
_(r,cLB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.wxml'] = [$gwx66_XC_4, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.wxml'] = $gwx66_XC_4( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.js";define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Jv3+",Object.assign({},require("~/v.js").modules,{"Jv3+":function(e,t,c){c.r(t);var n={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:{type:Object,default:()=>({title:"过敏无忧",content:{shortDesc:"确认收货15天内，消费者使用含“过敏无忧”服务标识的商品后出现过敏情况，可获得相应赔付",support:[{icon:"https://b.yzcdn.cn/public_files/fc24261cba622d8e495bfd80b9c1437a.png",name:"申请售后",desc:"出现过敏情况， 联系放心购客服申请售后"},{icon:"https://b.yzcdn.cn/public_files/df10f4ad77499e63d89525f0cdc262cf.png",name:"提供凭证",desc:"提供过敏部位照片、诊断证明等相关凭证"},{icon:"https://b.yzcdn.cn/public_files/b98e2d6556590eb081adfa3a04675321.png",name:"收到赔付",desc:"客服核实凭证无误后，消费者收到相应赔付"}],noticeList:["过敏部位照片+手持涉及事故的商品照片，需清晰 展示商品拆包情况和使用剩余量；","二级或二级以上医院出具的病历或诊断证明，需 包含身份信息、日期、诊断结果；","所有凭证需提供原图且保证内容真实、未经涂改 和增删，否则视为无效凭证不予赔付；","买家蓄意利用此服务牟利的，一经发现，有赞有权取消买家享受此服务的资格。"]}})},icon:{type:Object,require:!0,default:()=>{}}},data:()=>({contentFormat:{}}),computed:{logo(){var e,t;return null==(e=this.icon)||null==(t=e.white)?void 0:t.beauty_rights}},methods:{onClose(){this.$emit("close")}},ud:!0},d=c("9ZMt");t.default=d.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.js'});require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeBeautyRights.js");$gwx66_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_5 || [];
function gz$gwx66_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([[6],[[7],[3,'content']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_5=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_5_1()
var oPB=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,10,e,s,gg)){lQB.wxVkey=1
var aRB=_v()
_(lQB,aRB)
if(_oz(z,11,e,s,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
}
lQB.wxXCkey=1
_(r,oPB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.wxml'] = [$gwx66_XC_5, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.wxml'] = $gwx66_XC_5( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.js";define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("93uY",Object.assign({},require("~/v.js").modules,{"93uY":function(e,t,o){o.r(t);var r=o("YehF"),u=getApp(),n={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:{type:Object,default:()=>({title:"坏损无忧",content:{shortDesc:"签收后24小时内发现商品破损、污渍、生鲜类变质/坏果等情况，可申请放心购赔付（仅限快递配送、同城第三方配送订单）",shortDescRetail:"签收后24小时内发现商品破损、污渍、生鲜类变质/坏果等情况，可申请放心购赔付（仅限同城第三方配送订单）",desc:{text:["申请放心购赔付须提供商品特写照片、配送信息等凭证，所有凭证需保证内容真实、未经涂改和增删，否则视为无效凭证不予赔付。"],strong:[1]},grayDesc:"",support:[]}})},icon:{type:Object,require:!0,default:()=>{}}},data:()=>({contentFormat:{}}),computed:{logo(){var e,t;return null==(e=this.icon)||null==(t=e.white)?void 0:t.damage_subsidy},isRetailShop(){var e;return e=u.getShopInfoSync()||{},Object(r.e)(e||{})}},methods:{onClose(){this.$emit("close")}},ud:!0},s=o("9ZMt");t.default=s.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.js'});require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDamageSubsidy.js");$gwx66_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_6 || [];
function gz$gwx66_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([[7],[3,'data']])
Z([3,'index'])
Z([3,'c'])
Z([[6],[[7],[3,'data']],[3,'content']])
Z(z[12])
Z([[6],[[7],[3,'c']],[3,'subTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_6=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_6_1()
var eTB=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,10,e,s,gg)){bUB.wxVkey=1
var oVB=_v()
_(bUB,oVB)
if(_oz(z,11,e,s,gg)){oVB.wxVkey=1
var xWB=_v()
_(oVB,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_v()
_(h1B,c3B)
if(_oz(z,16,cZB,fYB,gg)){c3B.wxVkey=1
}
c3B.wxXCkey=1
return h1B
}
xWB.wxXCkey=2
_2z(z,14,oXB,e,s,gg,xWB,'c','index','index')
}
oVB.wxXCkey=1
}
bUB.wxXCkey=1
_(r,eTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.wxml'] = [$gwx66_XC_6, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.wxml'] = $gwx66_XC_6( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.js";define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("wU7z",Object.assign({},require("~/v.js").modules,{wU7z:function(t,e,s){s.r(e);var a=s("Fcif"),i={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:Object},computed:{data(){if(this.content)return{title:this.content.title,content:this.content.content.map(t=>Object(a.a)({},t,{text:t.text.map((e,s)=>({content:e,isSpanTag:this.isSpanTag(t.tagSpan,s),isBold:this.isBold(t.strong,s),isImageTag:this.isImageTag(t.tagImg,s),style:this.spanStyle(t.style,s),isCategory:this.isCategory(t.category,s)}))}))}}},methods:{onClose(){this.$emit("close")},isSpanTag:(t,e)=>t&&t.includes(e),isImageTag:(t,e)=>t&&t.includes(e),isCategory:(t,e)=>t&&t.includes(e),isBold:(t,e)=>t&&t.includes(e),spanStyle:(t,e)=>t&&t[e]||""},ud:!0},n=s("9ZMt");e.default=n.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.js'});require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeDeclare.js");$gwx66_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_7 || [];
function gz$gwx66_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([[6],[[7],[3,'content']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_7=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_7_1()
var l5B=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,10,e,s,gg)){a6B.wxVkey=1
var t7B=_v()
_(a6B,t7B)
if(_oz(z,11,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
}
a6B.wxXCkey=1
_(r,l5B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.wxml'] = [$gwx66_XC_7, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.wxml'] = $gwx66_XC_7( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.js";define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("1Pt8",Object.assign({},require("~/v.js").modules,{"1Pt8":function(t,e,o){o.r(e);var r={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:{type:Object,default:()=>({title:"放心吃",content:{shortDesc:"食品含异物、食用后不适引起就医，可提供凭证申请放心购赔付，最高可获与商品实付金额等额的赔付（上限500元）",support:[],noticeList:["含有异物：涉事食品照片，需清晰展示夹杂异物情况；同城配送、自提订单需在签收后24小时内申请赔付，物流发货订单需在确认收货后15天维权期内申请赔付；","食用后不适或中毒：提供二级或二级以上医院出具的病历或诊断证明，需包含身份信息、日期、诊断结果（ 需明确说明是由食源性导致的疾病）、医院出具的费用清单或发票；需在订单签收后72小时内就医，15 天维权期内申请赔付；","所有凭证需提供原图且保证内容真实、未经涂改和增删，否则视为无效凭证不予赔付；","买家蓄意利用此服务牟利的，一经发现，有赞有权取消买家享受此服务的资格。"]}})},icon:{type:Object,require:!0,default:()=>{}}},data:()=>({contentFormat:{}}),computed:{logo(){var t,e;return null==(t=this.icon)||null==(e=t.white)?void 0:e.eat_rights}},methods:{onClose(){this.$emit("close")}},ud:!0},n=o("9ZMt");e.default=n.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.js'});require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEatRights.js");$gwx66_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_8 || [];
function gz$gwx66_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([3,'index'])
Z([3,'c'])
Z([[6],[[7],[3,'contentFormat']],[3,'content']])
Z(z[11])
Z([3,'content1'])
Z([[6],[[7],[3,'c']],[3,'subTitle']])
Z([3,'rindex'])
Z([3,'row'])
Z([[6],[[7],[3,'c']],[3,'desc']])
Z(z[17])
Z([3,'dindex'])
Z([3,'c1'])
Z([[7],[3,'row']])
Z(z[21])
Z([3,'guarantee-effective__inline'])
Z([[2,'&&'],[[6],[[7],[3,'c1']],[3,'text']],[[2,'!'],[[6],[[7],[3,'c1']],[3,'url']]]])
Z([[6],[[7],[3,'c1']],[3,'url']])
Z([[6],[[6],[[7],[3,'c']],[3,'content']],[3,'length']])
Z([3,'cindex'])
Z([3,'item'])
Z([[6],[[7],[3,'c']],[3,'content']])
Z(z[29])
Z([3,'guarantee-effective__list-item'])
Z([[6],[[7],[3,'item']],[3,'subText']])
Z([[6],[[7],[3,'item']],[3,'effective']])
Z(z[0])
Z([3,'#00B355'])
Z([3,'passed'])
Z(z[0])
Z([3,'#969799'])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_8=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_8_1()
var b9B=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,10,e,s,gg)){o0B.wxVkey=1
var xAC=_v()
_(o0B,xAC)
var oBC=function(cDC,fCC,hEC,gg){
var cGC=_n('view')
_rz(z,cGC,'class',15,cDC,fCC,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,16,cDC,fCC,gg)){oHC.wxVkey=1
}
var aJC=_v()
_(cGC,aJC)
var tKC=function(bMC,eLC,oNC,gg){
var oPC=_v()
_(oNC,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_n('view')
_rz(z,oVC,'class',25,hSC,cRC,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,26,hSC,cRC,gg)){lWC.wxVkey=1
}
var aXC=_v()
_(oVC,aXC)
if(_oz(z,27,hSC,cRC,gg)){aXC.wxVkey=1
}
lWC.wxXCkey=1
aXC.wxXCkey=1
_(oTC,oVC)
return oTC
}
oPC.wxXCkey=2
_2z(z,23,fQC,bMC,eLC,gg,oPC,'c1','dindex','dindex')
return oNC
}
aJC.wxXCkey=2
_2z(z,19,tKC,cDC,fCC,gg,aJC,'row','rindex','rindex')
var lIC=_v()
_(cGC,lIC)
if(_oz(z,28,cDC,fCC,gg)){lIC.wxVkey=1
var tYC=_v()
_(lIC,tYC)
var eZC=function(o2C,b1C,x3C,gg){
var f5C=_n('view')
_rz(z,f5C,'class',33,o2C,b1C,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,34,o2C,b1C,gg)){c6C.wxVkey=1
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,35,o2C,b1C,gg)){h7C.wxVkey=1
var o8C=_mz(z,'b',['bind:_init',36,'color',1,'name',2],[],o2C,b1C,gg)
_(h7C,o8C)
}
else{h7C.wxVkey=2
var c9C=_mz(z,'b',['bind:_init',39,'color',1,'name',2],[],o2C,b1C,gg)
_(h7C,c9C)
}
c6C.wxXCkey=1
h7C.wxXCkey=1
h7C.wxXCkey=3
h7C.wxXCkey=3
_(x3C,f5C)
return x3C
}
tYC.wxXCkey=4
_2z(z,31,eZC,cDC,fCC,gg,tYC,'item','cindex','cindex')
}
oHC.wxXCkey=1
lIC.wxXCkey=1
lIC.wxXCkey=3
_(hEC,cGC)
return hEC
}
xAC.wxXCkey=4
_2z(z,13,oBC,e,s,gg,xAC,'c','index','index')
}
o0B.wxXCkey=1
o0B.wxXCkey=3
_(r,b9B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.wxml'] = [$gwx66_XC_8, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.wxml'] = $gwx66_XC_8( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.js";define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("nJ35",Object.assign({},require("~/v.js").modules,{nJ35:function(e,t,f){f.r(t);var i=f("Fcif"),c=f("9ZMt"),n={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:{type:Object,default:()=>({title:"生效情况",content:[{subTitle:"",desc:["自2020年5月22日18:00点起，有赞担保适用范围调整如下:"],content:[]},{subTitle:"适⽤商品类型",desc:[{text:"部分商品类目暂不支持，详情 {{link}}",link:[{key:"link",text:"查看",href:"https://help.youzan.com/displaylist/detail_4_4-2-47117"}]},"参考商品类型时，无需参考商品的配送方式。"],content:[{text:"实物商品",subText:"物流发货",effective:!0},{text:"虚拟商品",subText:"无需物流",effective:!1},{text:"电子卡券",subText:"无需物流",effective:!1},{text:"酒店商品",subText:"无需物流",effective:!0},{text:"蛋糕烘焙",subText:"同城送/自提",effective:!1},{text:"虚付费优惠券",subText:"无需物流",effective:!1}]},{subTitle:"适⽤订单类型",desc:["其中分销买家订单是否适⽤有赞担保，由供货商是否加⼊有赞担保决定。 自2020年6月18日10时起，有赞担保重新支持海淘订单。"],content:[{text:"普通订单",effective:!0},{text:"代付订单",effective:!0},{text:"送礼订单",effective:!0},{text:"心愿订单",effective:!0},{text:"分销供货订单",effective:!1},{text:"扫码收款订单",effective:!1},{text:"酒店订单",effective:!0},{text:"拼团/抽奖/多人订单",effective:!0},{text:"知识付费订单",effective:!1},{text:"储值卡/礼品卡订单",effective:!1},{text:"分销付费订单",effective:!0},{text:"订金预售订单",effective:!0},{text:"海淘订单",effective:!0},{text:"积分兑换订单",effective:!0},{text:"社区团购订单",effective:!0},{text:"周期购订单",effective:!1}]},{subTitle:"适⽤支付方式",desc:[],content:[{text:"微信支付",effective:!0},{text:"微信支付",subText:"货款直接给商家",effective:!0},{text:"支付宝支付",effective:!0},{text:"银行卡支付",effective:!0},{text:"货到付款",effective:!1},{text:"分期支付",effective:!0},{text:"找人代付",effective:!0},{text:"现金",effective:!1},{text:"标记资金",effective:!1},{text:"POS机",effective:!1},{text:"有赞零钱",effective:!0},{text:"组合支付",effective:!1}]}]})}},data:()=>({contentFormat:{}}),watch:{content(e){e&&this.descParsing()}},methods:{descParsing(){var e,t;this.contentFormat={title:(null==(e=this.content)?void 0:e.title)||"",content:null==(t=this.content)?void 0:t.content.map(e=>Object(i.a)({},e,{desc:e.desc.map(e=>{if("object"==typeof e){var t=(null==e?void 0:e.text)||"",f=null==e?void 0:e.text.match(/\{\{(.*?)\}\}/g),i=[];return f.forEach(f=>{var c=f.match(/\{\{(.*?)\}\}/)[1],n=null==e?void 0:e.link.find(e=>e.key===c);n&&((i=t.split(f).map(e=>({text:e}))).splice(1,0,{text:null==n?void 0:n.text,url:null==n?void 0:n.href}),i=i.filter(e=>!!e.text))}),i}return[{text:e}]})}))}},onClick(e){c.default.navigate({url:e,type:"navigateTo"})},onClose(){this.$emit("close")}},ud:!0};t.default=c.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.js'});require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeEffective.js");$gwx66_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_9 || [];
function gz$gwx66_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'guarantee-item__title'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([[6],[[7],[3,'content']],[3,'event']])
Z([3,'_tic'])
Z([3,'guarantee-item__title-icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_9=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_9_1()
var lAD=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,3,e,s,gg)){aBD.wxVkey=1
var tCD=_mz(z,'a',['bind:_init',4,'class',1,'name',2],[],e,s,gg)
_(aBD,tCD)
}
aBD.wxXCkey=1
aBD.wxXCkey=3
_(r,lAD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.wxml'] = [$gwx66_XC_9, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.wxml'] = $gwx66_XC_9( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.js";define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("xif1",Object.assign({},require("~/v.js").modules,{xif1:function(t,e,n){n.r(e);var i={props:{content:{type:Object,default:()=>{}},docs:{type:Object,required:!0,default:()=>{}}},computed:{icon(){var t,e;return(null==(t=this.docs)||null==(e=t.icon)?void 0:e.light[this.content.key])||"https://img01.yzcdn.cn/upload_files/2020/03/23/FsC5ZmJqm2yUIcKfgM9ChlX58Fu-.png"}},methods:{onClick(){this.content.event&&this.$emit("onClick",this.content)}},ud:!0},c=n("9ZMt");e.default=c.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.js'});require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteeItem.js");$gwx66_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_10 || [];
function gz$gwx66_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'arrow-left'])
Z([3,'top-left'])
Z([1,true])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'value']])
Z([[7],[3,'zIndex']])
Z(z[8])
Z([[6],[[7],[3,'content']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_10=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_10_1()
var bED=_mz(z,'a',['bind:_init',0,'bind:close',1,'closeIcon',1,'closeIconPosition',2,'closeable',3,'data-t',4,'position',5,'round',6,'show',7,'zIndex',8],[],e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,10,e,s,gg)){oFD.wxVkey=1
var xGD=_v()
_(oFD,xGD)
if(_oz(z,11,e,s,gg)){xGD.wxVkey=1
}
xGD.wxXCkey=1
}
oFD.wxXCkey=1
_(r,bED)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.wxml'] = [$gwx66_XC_10, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.wxml'] = $gwx66_XC_10( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.js";define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("w5rX",Object.assign({},require("~/v.js").modules,{w5rX:function(e,t,c){c.r(t);var n={props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},content:{type:Object,default:()=>({title:"免费上门取退",content:{shortDesc:"快递免费上门，取退后优先退款到账",desc:"有赞担保为买家提供的售后升级服务，包含上门取件、退货包运费、优先退款3项售后服务。",grayDesc:"服务履约受买家的地域、信誉等因素影响，请以实际执行为准。1个订单可享受1次免费上门取退服务。",support:[{icon:"https://b.yzcdn.cn/public_files/d7e93cb3bf6303f57265b4c95f699fe7.png",name:"上门取件",desc:"快递员免费上门取件，运费一口价，低于全网均价。"},{icon:"https://b.yzcdn.cn/public_files/8cc716c2315d99866eefd3b219649d63.png",name:"退货包运费",desc:"退换货成功后可补贴运费，若选择上门取件，也可直抵运费。"},{icon:"https://b.yzcdn.cn/public_files/47dc1c2288c5c9929c5bffa2396f4b47.png",name:"优先退款",desc:"上门取件揽收完成后，退款原路退回。"}]}})},icon:{type:Object,require:!0,default:()=>{}}},data:()=>({contentFormat:{}}),computed:{logo(){var e,t;return null==(e=this.icon)||null==(t=e.white)?void 0:t.free_pickup_return}},methods:{onClose(){this.$emit("close")}},ud:!0},r=c("9ZMt");t.default=r.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.js'});require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/components/guarantee-pop/GuaranteePickup.js");$gwx66_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_11 || [];
function gz$gwx66_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'yz-guarantee-fixed long-cell'])
Z([[8],'tap',[[8],'en',[1,'showDetail']]])
Z([1,true])
Z([3,'yz-guarantee-fixed__img-title'])
Z([3,'商家赠送'])
Z([3,'yz-guarantee-fixed__value'])
Z(z[1])
Z(z[2])
Z(z[2])
Z([3,'height: 75vh;'])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'confirm',[[8],'en',[1,'onClose']]]])
Z([[7],[3,'showPopup']])
Z([[7],[3,'themeColors']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_11=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/widgets/rt/YzGuaranteeForSkuOrder.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_11_1()
var fID=_n('view')
var cJD=_v()
_(fID,cJD)
if(_oz(z,0,e,s,gg)){cJD.wxVkey=1
var hKD=_mz(z,'a',['bind:_init',1,'bind:tap',1,'border',2,'class',3,'data-t',4,'isLink',5,'titleClass',6,'value',7,'valueClass',8],[],e,s,gg)
_(cJD,hKD)
}
else{cJD.wxVkey=2
}
var oLD=_mz(z,'b',['bind:_init',10,'bind:close',1,'bind:confirm',2,'customStyle',3,'data-t',4,'show',5,'themeColors',6],[],e,s,gg)
_(fID,oLD)
cJD.wxXCkey=1
cJD.wxXCkey=3
_(r,fID)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/widgets/rt/YzGuaranteeForSkuOrder.wxml'] = [$gwx66_XC_11, './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/widgets/rt/YzGuaranteeForSkuOrder.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/widgets/rt/YzGuaranteeForSkuOrder.wxml'] = $gwx66_XC_11( './packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/widgets/rt/YzGuaranteeForSkuOrder.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/widgets/rt/YzGuaranteeForSkuOrder";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/widgets/rt/YzGuaranteeForSkuOrder.js";define("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/widgets/rt/YzGuaranteeForSkuOrder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("V0AA",Object.assign({},require("~/v.js").modules,{V0AA:function(e,o,t){t.r(o);var n=t("US/N"),i={name:"yz-guarantee-for-sku-order",props:{themeColors:Object,isShow:{type:Boolean,default:!1}},data:()=>({showPopup:!1,logoAddYouzan:!1,isDocFetched:!1,logo:"//b.yzcdn.cn/security/fangxin-green.svg",docs:{icon:{logo:{iconShortTextGreen:"//b.yzcdn.cn/security/fangxin-green.svg"}}}}),computed:{content(){var e,o;return(null==(e=this.docs)||null==(o=e.orderBuyPage)?void 0:o.fixedPopContent)||[{key:"persional_customer_service",desc:"专属客服",content:"点击订单详情页-有赞放心购专线客服，快速解决售后问题。",icon:"//b.yzcdn.cn/guarantee/dark/persional_customer_service.png"},{key:"priority_claims",desc:"优先赔付",content:"符合描述不当、运费争议、商家不履约等情况并提供有效凭证的，在赔付申请有效期内发起的，有赞将联合中国人寿保险先行赔付。",icon:"//b.yzcdn.cn/guarantee/dark/priority_claims.png"}]}},watch:{logoAddYouzan(){this.updateLogo()},"docs.icon.logo.iconShortTextGreen":function(){this.updateLogo()}},mounted(){this.abtest(),this.init()},methods:{init(){this.isDocFetched||Object(n.default)({path:"/wscassets/api/security/guarantee/docs",method:"GET",data:{isFxg:!0},options:{useCdn:!0}}).then(e=>{this.docs=e,this.isDocFetched=!0})},updateLogo(){var e,o,t;this.logo=this.logoAddYouzan?"//b.yzcdn.cn/guarantee/youzan-fangxin-green.png":(null==(e=this.docs)||null==(o=e.icon)||null==(t=o.logo)?void 0:t.iconShortTextGreen)||"//b.yzcdn.cn/security/fangxin-green.svg"},showDetail(){this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"click_gurantee",en:"点击有赞担保",params:{hide_guarantee:this.hideYzGuarantee}}),this.showPopup=!0,this.$emit("fetch-doc")},onClose(){this.showPopup=!1},abtest(){}},ud:!0},s=t("9ZMt");o.default=s.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/widgets/rt/YzGuaranteeForSkuOrder.js'});require("packages/goods-main/rt/assets-tee-extensions-guarantee-components-local/widgets/rt/YzGuaranteeForSkuOrder.js");$gwx66_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_12 || [];
function gz$gwx66_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'supportSkuDirectOrder']]],[[2,'||'],[[7],[3,'priorUse']],[[7],[3,'showInstallment']]]])
Z([3,'feae0'])
Z([3,'c0aa61'])
Z([[7],[3,'priorUse']])
Z([3,'_p'])
Z([a,[[2,'?:'],[1,true],[1,'c6e2ba'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'payWaysData']],[3,'payWay']],[1,'PRIOR_USE']],[1,'ed2b5'],[1,'']],[3,' '],[[2,'?:'],[1,true],[1,'c609e6'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[7],[3,'canPriorUse']]],[1,'c3262d'],[1,'']],[3,' c89585']])
Z([[8],'tap',[[9],[[8],'en',[1,'selectType']],[[8],'args',[[4],[[5],[1,'PRIOR_USE']]]]]])
Z([3,'_tic'])
Z([3,'baec6'])
Z([[7],[3,'showInstallment']])
Z(z[4])
Z([a,z[5][1],z[5][2],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'payWaysData']],[3,'payWay']],[1,'installment']],[1,'ed2b5'],[1,'']],z[5][8]])
Z([[8],'tap',[[9],[[8],'en',[1,'selectType']],[[8],'args',[[4],[[5],[1,'installment']]]]]])
Z([[6],[[7],[3,'installment']],[3,'badge']])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'payWaysData']],[3,'payWay']],[1,'installment']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_12=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_12_1()
var oND=_v()
_(r,oND)
if(_oz(z,0,e,s,gg)){oND.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',1,e,s,gg)
var tQD=_n('view')
_rz(z,tQD,'class',2,e,s,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,3,e,s,gg)){eRD.wxVkey=1
var oTD=_mz(z,'view',['bind:tap',4,'class',1,'data-t',2],[],e,s,gg)
var xUD=_mz(z,'i',['bind:_init',7,'class',1],[],e,s,gg)
_(oTD,xUD)
_(eRD,oTD)
}
var bSD=_v()
_(tQD,bSD)
if(_oz(z,9,e,s,gg)){bSD.wxVkey=1
var oVD=_mz(z,'view',['bind:tap',10,'class',1,'data-t',2],[],e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,13,e,s,gg)){fWD.wxVkey=1
var cXD=_n('i')
_rz(z,cXD,'bind:_init',14,e,s,gg)
_(fWD,cXD)
}
fWD.wxXCkey=1
fWD.wxXCkey=3
_(bSD,oVD)
}
eRD.wxXCkey=1
eRD.wxXCkey=3
bSD.wxXCkey=1
bSD.wxXCkey=3
_(lOD,tQD)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,15,e,s,gg)){aPD.wxVkey=1
}
aPD.wxXCkey=1
_(oND,lOD)
}
oND.wxXCkey=1
oND.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.wxml'] = [$gwx66_XC_12, './packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.wxml'] = $gwx66_XC_12( './packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.js";define("packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("cDqh",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{cDqh:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("VmHG"),r=a("YeA1"),n=a("pvGL"),h={name:"Payways",data(){return this.store=Object(n.a)(this.ctx),Object(i.c)(this,["payChannels","payWaysData","kdtId","sku","supportSkuDirectOrder","showCouponTips"]),Object(s.a)({},Object(i.d)(this,["supportSkuDirectOrder","priorUse","showInstallment","payWaysData","canPriorUse","installment","installmentList","isGrey","skuUnselected"]))},watch:{"payWaysData.payWay":function(e){this.handlePayWayChange(e)},canPriorUse(){this.updateCommit()}},created(){Object(i.b)(this,["handlePayWayChange","updateCommit","selectType","onSelected"]),this.init()},methods:{init(){Object(r.b)(this,{payChannels:this.store.setPriorUseExtra,goods:this.store.setGoogds}),Object(r.d)(this,{"cashier:change":this.store.handleCachierChange,"sku:num-change":this.store.handleSkuNumChange,"sku:selected":this.store.handleSkuSelected}),Object(r.e)(this,{setPayWayData:this.store.setPayWayData,"installment:update":this.store.updatePayWays,"installment:validate":this.store.validatePayWays})}}},c=a("9ZMt");t.default=c.default.component(h)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.js'});require("packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/Main.js");$gwx66_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_13 || [];
function gz$gwx66_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPriorUseTips']])
Z([[2,'==='],[[6],[[7],[3,'payWaysData']],[3,'payWay']],[1,'PRIOR_USE']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_13=true;
var x=['./packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_13_1()
var oZD=_v()
_(r,oZD)
if(_oz(z,0,e,s,gg)){oZD.wxVkey=1
var c1D=_v()
_(oZD,c1D)
if(_oz(z,1,e,s,gg)){c1D.wxVkey=1
}
c1D.wxXCkey=1
}
oZD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.wxml'] = [$gwx66_XC_13, './packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.wxml'];else __wxAppCode__['packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.wxml'] = $gwx66_XC_13( './packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.wxml' );
	;__wxRoute = "packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.js";define("packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aJvw",Object.assign({},require("~/v.js").modules,{aJvw:function(a,e,t){t.r(e);var s=t("YeA1"),r={name:"SubmitNotice",data:()=>({payWaysData:{}}),logicData:()=>({supportSkuDirectOrder:!1,showCouponTips:!1,payChannels:[]}),computed:{showPriorUseTips(){return!this.supportSkuDirectOrder&&!this.showCouponTips&&"PRIOR_USE"===this.payWaysData.payWay},priorUse(){return this.payChannels&&this.payChannels.find(a=>"PRIOR_USE"===a.payChannel)}},created(){Object(s.b)(this,["payWaysData","supportSkuDirectOrder","showCouponTips","payChannels"])},methods:{handlePriorUseTipsClick(){this.ctx.event.emit("sku:hide"),this.ctx.event.emit("payWaysData:update",{show:!0})}},ud:!0},i=t("9ZMt");e.default=i.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.js'});require("packages/goods-main/rt/assets-tee-extensions-sku-pay-ways-local/rt/SubmitNotice.js");$gwx66_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_14 || [];
function gz$gwx66_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'themeVars']])
Z([[2,'&&'],[[7],[3,'recommend']],[[2,'!'],[[6],[[7],[3,'this']],[3,'isSyncOrder']]]])
Z([3,'_p'])
Z([3,'c609e6'])
Z([[8],'tap',[[8],'en',[1,'updatePopUp']]])
Z([3,'_tic'])
Z([a,[[2,'?:'],[1,true],[1,'baec6'],[1,'']],[3,' '],[[2,'?:'],[1,true],[[6],[[7],[3,'recommend']],[3,'payChannel']],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'recommend']],[3,'payChannel']],[1,'PRIOR_USE']])
Z(z[5])
Z([3,'c31366'])
Z([3,'arrow'])
Z([3,'14'])
Z([[6],[[7],[3,'payWaysData']],[3,'show']])
Z(z[5])
Z(z[2])
Z([3,'去使用'])
Z([3,'e21e6'])
Z([3,'none'])
Z([[8],'close',[[8],'en',[1,'toUse']]])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_14=true;
var x=['./packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_14_1()
var l3D=_n('view')
_rz(z,l3D,'style',0,e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,1,e,s,gg)){a4D.wxVkey=1
var e6D=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var o8D=_mz(z,'i',['bind:_init',5,'class',1],[],e,s,gg)
_(e6D,o8D)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,7,e,s,gg)){b7D.wxVkey=1
var x9D=_mz(z,'a',['bind:_init',8,'class',1,'name',2,'size',3],[],e,s,gg)
_(b7D,x9D)
}
b7D.wxXCkey=1
b7D.wxXCkey=3
_(a4D,e6D)
}
var t5D=_v()
_(l3D,t5D)
if(_oz(z,12,e,s,gg)){t5D.wxVkey=1
var o0D=_mz(z,'b',['bind:_init',13,'bind:close',1,'button',2,'class',3,'closeIcon',4,'data-t',5],[],e,s,gg)
_(t5D,o0D)
}
a4D.wxXCkey=1
a4D.wxXCkey=3
t5D.wxXCkey=1
t5D.wxXCkey=3
_(r,l3D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.wxml'] = [$gwx66_XC_14, './packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.wxml'] = $gwx66_XC_14( './packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.js";define("packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("FXDF",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{FXDF:function(e,a,t){t.r(a);var s=t("Fcif"),i=t("YeA1"),n=t("ONqW"),r=t("9ZMt"),d=t("TTtO"),h={data:()=>({env:{},abTraceId:"",goods:{},goodsPriceInfo:{},shopConfig:{},payWays:{},goodsBaseInfo:{},payWaysData:{},payChannels:[],umpActivity:{},goodsActivity:{},kdtId:0,buyerId:0,supportSkuDirectOrder:!1,themeVars:"",isSyncOrder:!1}),computed:{recommend(){return this.payChannels.find(e=>e.recommend)},isPriorData(){return this.recommend&&"PRIOR_USE"===this.recommend.payChannel&&!this.isSyncOrder}},watch:{recommend(){this.log({ei:"wsc_g_pay_channels_recommend_view",en:"商详页加载支付方式推荐位"})}},created(){Object(i.b)(this,["env","goods","goodsPriceInfo","shopConfig","payWays","goodsBaseInfo","umpActivity","goodsActivity","kdtId","buyerId","supportSkuDirectOrder","themeVars"]),Object(i.d)(this,{goodsSetupReady:()=>{this.initPayChannels()},"payWaysData:update":e=>{this.payWaysData=Object(s.a)({},this.payWaysData,e),this.ctx.data.payWaysData=this.payWaysData}}),this.checkNeedSyncOrderScene()},methods:{initPayChannels(){var{kdtId:e}=this,{goodsPriceInfo:{minPrice:a},payWays:{isInstallment:t=0},goodsActivity:{presale:s}}=this,i=this.buyerId,{id:n,isFastBuy:h=0,isVirtual:c=!1}=this.goodsBaseInfo||{},y=r.default.getEnv();Object(d.a)({isInstalment:"weapp"===y?0:+t,sourceFrom:"ITEM_DETAIL",bizCode:"E_TRANS",deviceType:"web"===y?"WX_H5":"WX_MINI_APP",totalPrice:a,kdtId:e,userId:i,itemList:JSON.stringify([{itemId:n||this.goods.id,itemActivities:[...Object.keys(this.umpActivity).filter(e=>this.umpActivity[e]&&"pageType"!==e)],preSale:String(!!s),virtual:String(c),count:1}]),extInfo:JSON.stringify({fastBuy:String(!!h),defaultResult:String(!!this.payChannels.find(e=>"PRIOR_USE"===e.payChannel))})}).then(e=>{var{channels:a}=e;if(this.isSyncOrder)return this.ctx.data.payChannels=[],void(this.payChannels=[]);this.ctx.data.payChannels=a,this.payChannels=a})},checkNeedSyncOrderScene(){this.ctx.env.getQueryAsync().then(e=>{this.ctx.lambdas.checkIsNeedSyncOrderScene&&this.ctx.lambdas.checkIsNeedSyncOrderScene(e).then(e=>{this.isSyncOrder=e,this.isSyncOrder&&(this.ctx.data.payChannels=[],this.payChannels=[])})})},closePopUp(){this.payWaysDataUpdate({show:!1})},payWaysDataUpdate(e){this.payWaysData=Object(s.a)({},this.payWaysData,e),this.ctx.data.payWaysData=this.payWaysData},updatePopUp(){this.log({ei:"wsc_g_pay_channels_recommend_click",en:"商详页点击支付方式推荐位"}),this.isPriorData?this.payWaysDataUpdate({show:!0}):(this.ctx.event.emit("showNearSku"),this.updatePreferredPayChannel("INSTALMENT"),this.payWaysDataUpdate({payWay:"installment"}))},toUse(){this.updatePreferredPayChannel("PRIOR_USE"),this.payWaysDataUpdate({show:!1,payWay:"PRIOR_USE"}),this.ctx.event.emit("showNearSku"),this.log({ei:"wsc_g_prior_use_touse_click",en:"商详页面先用后付面板点击去使用"})},updatePreferredPayChannel(e){this.supportSkuDirectOrder&&(this.ctx.data.preferredPayChannel=e)},log(e){var{ei:a,en:t}=e,{payChannels:s=[]}=this;Object(n.a)().log({et:"custom",ei:a,en:t,params:{goodsId:this.goods.id,abTraceId:this.abTraceId,channels:s.map(e=>e.payChannel).join(","),recommend_channel:s[0].payChannel,page_scene:"ranta"}})}},ud:!0};a.default=r.default.component(h)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.js'});require("packages/goods-main/rt/ext-tee-assets-prior-use-block-local/rt/Widget.js");$gwx66_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_15 || [];
function gz$gwx66_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[6],[[7],[3,'presaleProgressOpt']],[3,'show']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-54']])
Z(z[0])
Z([3,'presaleProgressBlock'])
Z([[7],[3,'presaleProgressOpt']])
Z([[7],[3,'rmId']])
Z([[6],[[7],[3,'actDetailOpt']],[3,'show']])
Z(z[0])
Z([[7],[3,'actDetailOpt']])
Z([[6],[[7],[3,'newProductLaunchOpt']],[3,'show']])
Z(z[0])
Z([[7],[3,'newProductLaunchOpt']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_15=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_15_1()
var cBE=_n('view')
var hCE=_v()
_(cBE,hCE)
if(_oz(z,1,e,s,gg)){hCE.wxVkey=1
var oFE=_v()
_(hCE,oFE)
if(_oz(z,2,e,s,gg)){oFE.wxVkey=1
var lGE=_mz(z,'a',['bind:_init',3,'data-ref',1,'opt',2,'rmId',3],[],e,s,gg)
_(oFE,lGE)
}
oFE.wxXCkey=1
oFE.wxXCkey=3
}
var oDE=_v()
_(cBE,oDE)
if(_oz(z,7,e,s,gg)){oDE.wxVkey=1
var aHE=_mz(z,'b',['bind:_init',8,'opt',1],[],e,s,gg)
_(oDE,aHE)
}
var cEE=_v()
_(cBE,cEE)
if(_oz(z,10,e,s,gg)){cEE.wxVkey=1
var tIE=_mz(z,'c',['bind:_init',11,'opt',1],[],e,s,gg)
_(cEE,tIE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
oDE.wxXCkey=1
oDE.wxXCkey=3
cEE.wxXCkey=1
cEE.wxXCkey=3
_(r,cBE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.wxml'] = [$gwx66_XC_15, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.wxml'] = $gwx66_XC_15( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("NHCP",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{NHCP:function(e,t,s){s.r(t);var r=s("Fcif"),o=s("jzOx"),c=s("YeA1"),i=s("VmHG"),a={data(){return this.store=Object(o.a)(this.ctx),Object(i.c)(this,["goodsActivity","goodsPriceInfo","currentActivity","goodsBaseInfo","shopBaseInfo","theme","umpActivity","env"]),Object(r.a)({},Object(i.d)(this,["presaleProgressOpt","actDetailOpt","newProductLaunchOpt"]))},created(){Object(c.e)(this,{showDepositPresalInfo:e=>{this.$refs.presaleProgressBlock.setShowDepositPresalInfo(e)}})}},u=s("9ZMt");t.default=u.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/rt/Main.js");$gwx66_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_16 || [];
function gz$gwx66_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([1,true])
Z([3,'c341e4'])
Z([[7],[3,'customStyle']])
Z([[9],[[8],'close',[[8],'en',[1,'hidePopUp']]],[[8],'clickOverlay',[[8],'en',[1,'hidePopUp']]]])
Z([3,'bottom'])
Z(z[3])
Z(z[3])
Z([[7],[3,'show']])
Z(z[1])
Z([3,'c1f5cb'])
Z([[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]])
Z(z[0])
Z(z[1])
Z([3,'c96ff0'])
Z([[8],'tap',[[8],'en',[1,'hidePopUp']]])
Z(z[3])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_16=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_16_1()
var bKE=_mz(z,'a',['bind:_init',0,'bind:click-overlay',1,'bind:close',1,'closeable',2,'customClass',3,'customStyle',4,'data-t',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var oLE=_n('slot')
_(bKE,oLE)
var xME=_mz(z,'view',['catch:tap',11,'class',1,'data-t',2],[],e,s,gg)
var oNE=_mz(z,'b',['bind:_init',14,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'type',5],[],e,s,gg)
_(xME,oNE)
_(bKE,xME)
_(r,bKE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.wxml'] = [$gwx66_XC_16, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.wxml'] = $gwx66_XC_16( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("RXI3",Object.assign({},require("~/v.js").modules,{RXI3:function(e,t,i){i.r(t);var r={name:"activity-detail-pop",props:{show:{type:Boolean,default:!1},title:{type:String,default:""},customStyle:{type:String,value:""}},methods:{hidePopUp(){this.$emit("close")}},ud:!0},o=i("9ZMt");t.default=o.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/DetailPop.js");$gwx66_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_17 || [];
function gz$gwx66_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showGoingList']])
Z([3,'c03ead'])
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'goGrouponGoingPath']]])
Z([3,'_tic'])
Z([3,'c31683'])
Z([3,'以下小伙伴正在发起拼团，你可以直接参加'])
Z([3,'a4d34'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'grouponGoingList']])
Z(z[8])
Z([[7],[3,'activityInfo']])
Z([[6],[[7],[3,'item']],[3,'groupAlias']])
Z(z[4])
Z([[6],[[7],[3,'item']],[3,'formatRemainTime']])
Z([[6],[[7],[3,'item']],[3,'remainJoinNum']])
Z([[7],[3,'kdtId']])
Z([[6],[[7],[3,'item']],[3,'fansPicture']])
Z([[6],[[7],[3,'item']],[3,'fansNickname']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_17=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_17_1()
var cPE=_v()
_(r,cPE)
if(_oz(z,0,e,s,gg)){cPE.wxVkey=1
var hQE=_n('view')
_rz(z,hQE,'class',1,e,s,gg)
var oRE=_mz(z,'view',['bind:tap',2,'data-t',1],[],e,s,gg)
var cSE=_mz(z,'a',['bind:_init',4,'customClass',1,'title',2,'titleClass',3],[],e,s,gg)
_(oRE,cSE)
_(hQE,oRE)
var oTE=_v()
_(hQE,oTE)
var lUE=function(tWE,aVE,eXE,gg){
var oZE=_mz(z,'b',['activityInfo',12,'alias',1,'bind:_init',2,'countDown',3,'gapNum',4,'kdtId',5,'thumbUrl',6,'title',7],[],tWE,aVE,gg)
_(eXE,oZE)
return eXE
}
oTE.wxXCkey=4
_2z(z,10,lUE,e,s,gg,oTE,'item','index','index')
_(cPE,hQE)
}
cPE.wxXCkey=1
cPE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.wxml'] = [$gwx66_XC_17, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.wxml'] = $gwx66_XC_17( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("8VrL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8VrL":function(t,i,o){o.r(i);var n=o("B9LC"),r=o("YeA1"),e={name:"groupon-going-list",props:{grouponActivity:Object,activityInfo:Object,kdtId:Number},data:()=>({timeList:[]}),computed:{showGoingList(){var{ongoingGroup:t=[]}=this.grouponActivity||{};return t.length>0},grouponGoingList(){var{ongoingGroup:t=[]}=this.grouponActivity||{};return t.forEach((t,i)=>{t.formatRemainTime=this.timeList[i]}),t}},created(){var t=(this.grouponGoingList||[]).map(t=>t.remainTime);this.runCountDown(t)},destroyed(){this.countDown&&this.countDown.stop&&this.countDown.stop()},methods:{runCountDown(t){this.countDown=new n.a(t,{onChange:t=>{this.timeList=t.map(t=>{var{day:i,hour:o,minute:n,second:r}=t;return(i>0?i+"天":"")+String(o).padStart(2,0)+":"+String(n).padStart(2,0)+":"+String(r).padStart(2,0)})}})},goGrouponGoingPath(){var{activityId:t,activityType:i}=this.grouponActivity;Object(r.a)().dmc.navigate("GrouponGoing",{kdtId:this.kdtId,activityId:t,activityType:i})}},ud:!0},a=o("9ZMt");i.default=a.default.component(e)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingList.js");$gwx66_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_18 || [];
function gz$gwx66_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'ee50d'])
Z([[8],'tap',[[8],'en',[1,'goJoinUrl']]])
Z([1,true])
Z([3,'small'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_18=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_18_1()
var o2E=_mz(z,'a',['bind:_init',0,'bind:tap',1,'customClass',1,'data-t',2,'round',3,'size',4],[],e,s,gg)
_(r,o2E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml'] = [$gwx66_XC_18, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml'] = $gwx66_XC_18( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("cEbv",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{cEbv:function(t,i,e){e.r(i);var a=e("YeA1"),r=e("LmKK"),c=e("AGZf"),o={name:"groupon-going-list-item",props:{alias:String,kdtId:Number,title:String,gapNum:Number,thumbUrl:String,countDown:String,activityInfo:Object},computed:{},methods:{goJoinUrl(){var{activityType:t,activityId:i}=this.activityInfo,e={alias:this.alias,kdt_id:this.kdtId};t&&(e.type=t),Object(r.a)({activityId:i,groupAlias:this.alias}).then(()=>{Object(a.a)().dmc.navigate("GrouponDetail",e)}).catch(t=>{160706002===(null==t?void 0:t.code)?Object(c.a)("该团已满或结束，请选择其他团参与"):Object(a.a)().dmc.navigate("GrouponDetail",e)})}},ud:!0},n=e("9ZMt");i.default=n.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGoingListItem.js");$gwx66_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_19 || [];
function gz$gwx66_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_19=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.wxml'] = [$gwx66_XC_19, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.wxml'] = $gwx66_XC_19( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("3GAd",Object.assign({},require("~/v.js").modules,{"3GAd":function(t,e,r){r.r(e);var u=[{title:"什么是多人拼团？",text:"多人拼团（以下简称：拼团）是指由多人一起拼单购买的团购活动，通过拼团买家可以享受比一般网购更低的折扣。"},{title:"怎样算拼团成功？",text:"在拼团有效期内找到满足人数的用户参加拼团，即可算拼团成功。"},{title:"拼团失败，怎样退款？",text:"若拼团有效期内没有凑齐人数，即算作拼团失败。系统会自动将所支付的货款原路退回，具体到账时间以各银行为准。"}],i={name:"groupon-guide",props:{grouponActivity:Object},computed:{rules(){var{subType:t,groupType:e}=this.grouponActivity;return"ladderGroupOn"===t&&(u[0]={title:"什么是阶梯拼团",text:"阶梯拼团（以下简称：拼团）是指团长在发起拼团时，选择指定的参团人数，邀请对应数量用户一起拼单购买的团购活动，参团人数越多，价格折扣越低。"}),+e&&u.push({title:"怎样算作新用户？",text:"用户未在店铺内有进行中的订单或已成交的订单则视为新用户。"}),u}},ud:!0},o=r("9ZMt");e.default=o.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponGuide.js");$gwx66_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_20 || [];
function gz$gwx66_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([3,'_tic'])
Z([1,false])
Z([3,'c6bf1b'])
Z([1,true])
Z([[7],[3,'title']])
Z([3,'d248b'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_20=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_20_1()
var h5E=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var o6E=_mz(z,'a',['bind:_init',2,'border',1,'customClass',2,'isLink',3,'title',4,'titleClass',5],[],e,s,gg)
_(h5E,o6E)
_(r,h5E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.wxml'] = [$gwx66_XC_20, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.wxml'] = $gwx66_XC_20( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("PG3K",Object.assign({},require("~/v.js").modules,{PG3K:function(t,r,o){o.r(r);var e=o("YeA1"),i={name:"groupon-intro-bar",props:{grouponActivity:Object,title:String,intro:String,kdtId:Number},computed:{grouponIntroQuery(){var t=this.grouponActivity||{};return{kdt_id:this.kdtId,groupType:t.groupType}}},methods:{gotoPage(){Object(e.a)().dmc.navigate("GrouponGuide",this.grouponIntroQuery)},onClick(){this.$emit("click")}},ud:!0},u=o("9ZMt");r.default=u.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/GrouponIntroBar.js");$gwx66_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_21 || [];
function gz$gwx66_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'groupOnActivityTitle']])
Z([3,'c8cac8'])
Z([[7],[3,'showGoingList']])
Z([[7],[3,'activityInfo']])
Z([3,'_tic'])
Z([[7],[3,'grouponActivity']])
Z([[7],[3,'kdtId']])
Z(z[3])
Z(z[4])
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'showPopUp']]])
Z(z[5])
Z([[7],[3,'grouponActivityIntro']])
Z(z[6])
Z(z[0])
Z(z[4])
Z(z[9])
Z([[8],'close',[[8],'en',[1,'hidePopUp']]])
Z([[7],[3,'showActivityPop']])
Z([[7],[3,'ruleTitle']])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_21=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_21_1()
var o8E=_v()
_(r,o8E)
if(_oz(z,0,e,s,gg)){o8E.wxVkey=1
var l9E=_n('view')
_rz(z,l9E,'class',1,e,s,gg)
var a0E=_v()
_(l9E,a0E)
if(_oz(z,2,e,s,gg)){a0E.wxVkey=1
var tAF=_mz(z,'a',['activityInfo',3,'bind:_init',1,'grouponActivity',2,'kdtId',3],[],e,s,gg)
_(a0E,tAF)
}
var eBF=_mz(z,'b',['activityInfo',7,'bind:_init',1,'bind:tap',2,'data-t',3,'grouponActivity',4,'intro',5,'kdtId',6,'title',7],[],e,s,gg)
_(l9E,eBF)
var bCF=_mz(z,'d',['bind:_init',15,'bind:close',1,'data-t',2,'show',3,'title',4],[],e,s,gg)
var oDF=_mz(z,'c',['bind:_init',20,'grouponActivity',1],[],e,s,gg)
_(bCF,oDF)
_(l9E,bCF)
a0E.wxXCkey=1
a0E.wxXCkey=3
_(o8E,l9E)
}
o8E.wxXCkey=1
o8E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.wxml'] = [$gwx66_XC_21, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.wxml'] = $gwx66_XC_21( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("qDq6",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{qDq6:function(t,i,r){r.r(i);var o=r("X9+V"),e=r("+66q"),u={name:"groupon-intro",props:{grouponActivity:Object,kdtId:Number,goodsPriceInfo:Object},data:()=>({showActivityPop:!1,activityRules:{}}),computed:{ruleTitle(){return this.activityRules.ruleTitle||"玩法详情"},showGoingList(){return 0!==this.goodsPriceInfo.stockNum},activityInfo(){var t;return(null==(t=this.grouponActivity)?void 0:t.activityInfo)||{}},grouponActivityIntro(){var t=this.grouponActivity||{},i="支付开团邀请"+(t.joinNum-1)+"人参团，人数不足自动退款。";if(1===t.groupType&&(i="支付开团邀请"+(t.joinNum-1)+"名新用户参团，人数不足自动退款。"),this.isLadderGroupOn){var{ladderList:r={}}=t,e=Object.values(r)[0].reduce((t,i)=>(t.push(i.scale+"人团￥"+Object(o.a)(i.skuPrice)+"起"),t),[]);e.push("先选择参团人数，支付后开团邀请好友参团，人数不足自动退款。"),i=e.join("，")}return i},isLadderGroupOn(){var t;return(null==(t=this.grouponActivity)?void 0:t.subType)===e.k.LADDER_GROUP_ON},groupOnActivityTitle(){var{groupType:t}=this.grouponActivity||{};return this.isLadderGroupOn?"拼团玩法-阶梯拼团":1===t?"拼团玩法-老带新拼团":"拼团玩法"}},methods:{showPopUp(){this.showActivityPop=!0},hidePopUp(){this.showActivityPop=!1}},ud:!0},s=r("9ZMt");i.default=s.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/groupon/index.js");$gwx66_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_22 || [];
function gz$gwx66_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showRules']],[[7],[3,'hasRules']]])
Z([3,'c4647f'])
Z([[6],[[7],[3,'activityRules']],[3,'label']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([[8],'tap',[[8],'en',[1,'showPopUp']]])
Z([1,true])
Z(z[3])
Z(z[4])
Z([[8],'close',[[8],'en',[1,'hidePopUp']]])
Z([[7],[3,'showActivityPop']])
Z([[7],[3,'ruleTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_22=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_22_1()
var oFF=_v()
_(r,oFF)
if(_oz(z,0,e,s,gg)){oFF.wxVkey=1
var fGF=_n('view')
_rz(z,fGF,'class',1,e,s,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,2,e,s,gg)){cHF.wxVkey=1
var hIF=_mz(z,'a',['bind:_init',3,'bind:tap',1,'border',2,'data-t',3,'isLink',4],[],e,s,gg)
_(cHF,hIF)
}
var oJF=_mz(z,'b',['bind:_init',8,'bind:close',1,'data-t',2,'show',3,'title',4],[],e,s,gg)
_(fGF,oJF)
cHF.wxXCkey=1
cHF.wxXCkey=3
_(oFF,fGF)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.wxml'] = [$gwx66_XC_22, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.wxml'] = $gwx66_XC_22( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aJur",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{aJur:function(t,e,i){i.r(e);var s=i("Fcif"),o=i("Arjo"),r={name:"other-intro",props:{activity:Object,activityInfo:Object,kdtId:String,shopName:String,shopPhone:String,goodsTitle:String},data:()=>({showActivityPop:!1}),computed:{showRules(){var{type:t}=this.activity;return o.a.indexOf(t)>-1},activityRules(){var{activity:t,showRules:e=!1,shopName:i,shopPhone:r,goodsTitle:a}=this,{type:h}=t;return e?o.b[h](Object(s.a)({},t,{shopName:i,shopPhone:r,goodsTitle:a})):{}},hasRules(){var{rules:t=[]}=this.activityRules;return t.length>0},ruleTitle(){return this.activityRules.ruleTitle||"玩法详情"}},methods:{showPopUp(){this.showActivityPop=!0},hidePopUp(){this.showActivityPop=!1}},ud:!0},a=i("9ZMt");e.default=a.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/other/index.js");$gwx66_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_23 || [];
function gz$gwx66_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_23=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_23_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.wxml'] = [$gwx66_XC_23, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.wxml'] = $gwx66_XC_23( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("1vYC",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"1vYC":function(t,e,i){i.r(e);var a=i("Fcif"),r=i("X9+V"),u={name:"tuan-pop",props:{activity:{type:Object,default:()=>({})}},computed:{tuanIntroRules(){return(this.activity.allRules||[]).filter(t=>t.min>0).map(t=>((t=Object(a.a)({},t)).value=Object(r.a)(t.value),t))},tuanIntroRulesDetail(){var{activity:t}=this;return 1===t.isCash?["1、通过【微信支付】付款，返现金额将通过 【微信退款】发放，请注意查收；","2、通过【银行卡】付款，返现金额将在3天内，原路发放至银行卡账户；","3、最高返现金额不超过你的现金支付金额；"]:2===t.isCash?["1、订单支付完成"+(0!==t.limitedDays&&t.limitedDays?t.limitedDays+"天":"")+"后，且未发起退款才会收到返现金额；","2、返现金额将发放至储值卡余额，请前往个人中心查看"]:void 0}},ud:!0},s=i("9ZMt");e.default=s.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/TuanPop.js");$gwx66_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_24 || [];
function gz$gwx66_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c8cac8'])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'c87f41'])
Z([[8],'tap',[[8],'en',[1,'showPopUp']]])
Z([1,true])
Z([3,'团购返现玩法'])
Z([3,'c0dadb'])
Z([[7],[3,'soldCount']])
Z([3,'i'])
Z([3,'item'])
Z([[7],[3,'showRules']])
Z(z[10])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'last']]])
Z(z[1])
Z(z[2])
Z([[8],'close',[[8],'en',[1,'hidePopUp']]])
Z([[7],[3,'showActivityPop']])
Z([[7],[3,'tuanIntroBarTitle']])
Z([[7],[3,'activity']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_24=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_24_1()
var lMF=_n('view')
_rz(z,lMF,'class',0,e,s,gg)
var aNF=_mz(z,'a',['bind:_init',1,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'title',6,'titleClass',7,'value',8],[],e,s,gg)
_(lMF,aNF)
var tOF=_v()
_(lMF,tOF)
var ePF=function(oRF,bQF,xSF,gg){
var fUF=_v()
_(xSF,fUF)
if(_oz(z,14,oRF,bQF,gg)){fUF.wxVkey=1
}
fUF.wxXCkey=1
return xSF
}
tOF.wxXCkey=2
_2z(z,12,ePF,e,s,gg,tOF,'item','i','i')
var cVF=_mz(z,'b',['bind:_init',15,'bind:close',1,'data-t',2,'show',3,'title',4],[],e,s,gg)
var hWF=_mz(z,'c',['activity',20,'bind:_init',1],[],e,s,gg)
_(cVF,hWF)
_(lMF,cVF)
_(r,lMF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.wxml'] = [$gwx66_XC_24, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.wxml'] = $gwx66_XC_24( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("jC0d",Object.assign({},require("~/v.js").modules,{jC0d:function(t,i,e){e.r(i);var s={name:"tuan-detail",props:{activity:{type:Object,default:()=>({})},theme:{type:Object,default:()=>({})}},data:()=>({showActivityPop:!1}),computed:{num(){var t,{activity:i={}}=this;return(null==(t=i.allRules)?void 0:t.length)||0},active(){var t=this.activity.soldCount||0,{allRules:i=[]}=this.activity,e=i.find((i,e)=>(i.index=e,i.min>t));return(e?(null==e?void 0:e.index)||1:i.length)-1},soldCount(){var{soldCount:t=0}=this.activity;return"已售"+t+"件"},showRules(){var{allRules:t=[]}=this.activity,i=this.active,e=[...t];t[this.num-1].last=!0,this.active?(t[i].active=!0,e=e.splice(i-this.num)):e.splice(0,1);var s=e.length;return 4===s&&e.splice(2,1),5===s&&e.splice(2,2),e},tuanIntroBarTitle(){var{activity:t}=this;return 1===t.isCash?"团购返现说明":2===t.isCash?"返储值金说明":void 0}},methods:{showPopUp(){this.showActivityPop=!0},hidePopUp(){this.showActivityPop=!1}},ud:!0},a=e("9ZMt");i.default=a.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/components/tuan/index.js");$gwx66_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_25 || [];
function gz$gwx66_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c0332'])
Z([[7],[3,'groupOnShow']])
Z([3,'_tic'])
Z([[6],[[7],[3,'opt']],[3,'goodsPriceInfo']])
Z([[6],[[7],[3,'opt']],[3,'currentActivity']])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([[7],[3,'tuanShow']])
Z(z[4])
Z(z[2])
Z([[6],[[7],[3,'opt']],[3,'theme']])
Z(z[4])
Z(z[2])
Z([[6],[[7],[3,'opt']],[3,'goodsTitle']])
Z([[6],[[7],[3,'opt']],[3,'shopName']])
Z([[6],[[7],[3,'opt']],[3,'shopPhone']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_25=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_25_1()
var cYF=_n('view')
_rz(z,cYF,'class',0,e,s,gg)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,1,e,s,gg)){oZF.wxVkey=1
var a2F=_mz(z,'a',['bind:_init',2,'goodsPriceInfo',1,'grouponActivity',2,'kdtId',3],[],e,s,gg)
_(oZF,a2F)
}
var l1F=_v()
_(cYF,l1F)
if(_oz(z,6,e,s,gg)){l1F.wxVkey=1
var t3F=_mz(z,'b',['activity',7,'bind:_init',1,'theme',2],[],e,s,gg)
_(l1F,t3F)
}
else{l1F.wxVkey=2
var e4F=_mz(z,'c',['activity',10,'bind:_init',1,'goodsTitle',2,'shopName',3,'shopPhone',4],[],e,s,gg)
_(l1F,e4F)
}
oZF.wxXCkey=1
oZF.wxXCkey=3
l1F.wxXCkey=1
l1F.wxXCkey=3
l1F.wxXCkey=3
_(r,cYF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.wxml'] = [$gwx66_XC_25, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.wxml'] = $gwx66_XC_25( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("I/I3",Object.assign({},require("~/v.js").modules,{"I/I3":function(t,e,i){i.r(e);var r={name:"activity-detail-block",props:{opt:{type:Object,default:()=>({})}},data:()=>({groupOnShow:!1,tuanShow:!1}),watch:{"opt.currentActivity":{handler(t){null!=t&&t.type&&this.setActivityType(t.type)},immediate:!0}},methods:{setActivityType(t){var e;this.groupOnShow=!1,this.tuanShow=!1,("tuan"!==t||null!=(e=this.opt.currentActivity)&&e.isCash)&&(this[t+"Show"]=!0)}},ud:!0},a=i("9ZMt");e.default=a.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/ump/goods-activity-detail-block/index.js");$gwx66_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_26 || [];
function gz$gwx66_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showProgress']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_26=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_26_1()
var o6F=_v()
_(r,o6F)
if(_oz(z,0,e,s,gg)){o6F.wxVkey=1
}
o6F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.wxml'] = [$gwx66_XC_26, './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.wxml'] = $gwx66_XC_26( './packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("5scK",Object.assign({},require("~/v.js").modules,{"5scK":function(e,s,r){r.r(s);var t=r("q29p"),o=r.n(t),a={props:{opt:{type:Object,default:()=>({})}},data:()=>({showPresaleProgress:!0}),computed:{showProgress(){return this.opt.show&&this.showPresaleProgress},progressPoint(){var e=this.opt.progressText.length-1;return this.opt.progressText.slice(0,e)},depositPaymentTime(){var{balanceDueStart:e,balanceDueEnd:s,balanceDueDayStart:r,balanceDueDayEnd:t,preSalePeriod:a}=this.opt.presale||{},n="";return n="支付尾款: "+o()(e,"YYYY.MM.DD HH:mm:ss")+" - "+o()(s,"YYYY.MM.DD HH:mm:ss"),1===a&&(n="支付尾款: 定金支付"+r+"天后开始支付，"+t+"天内完成支付"),n}},methods:{setShowDepositPresalInfo(e){this.showPresaleProgress=!!e}},ud:!0},n=r("9ZMt");s.default=n.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-activity-block-local/widgets/presale-progress/rt/index.js");$gwx66_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_27 || [];
function gz$gwx66_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'buyer-show-cell'])
Z([[8],'tap',[[8],'en',[1,'jumpPage']]])
Z([1,true])
Z([[7],[3,'cellTitle']])
Z([3,'b894e'])
Z([3,'查看全部'])
Z([3,'c3b686'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_27=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_27_1()
var o8F=_mz(z,'a',['bind:_init',0,'bind:tap',1,'border',1,'class',2,'data-t',3,'isLink',4,'title',5,'titleClass',6,'value',7,'valueClass',8],[],e,s,gg)
_(r,o8F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml'] = [$gwx66_XC_27, './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml'] = $gwx66_XC_27( './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.js";define("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/dBf",Object.assign({},require("~/v.js").modules,{"/dBf":function(t,e,r){r.r(e);var s=r("YeA1"),u={name:"show-cell",props:{count:Number,alias:String,kdtId:Number},computed:{cellTitle(){return"买家秀"+(this.count>0?" ("+this.count+")":"")}},methods:{jumpPage(){Object(s.a)().dmc.navigate("BuyersShowList",{alias:this.alias,kdtId:this.kdtId})}},ud:!0},a=r("9ZMt");e.default=a.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowCell.js");$gwx66_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_28 || [];
function gz$gwx66_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_28=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.wxml'] = [$gwx66_XC_28, './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.wxml'] = $gwx66_XC_28( './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.js";define("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("iUdY",Object.assign({},require("~/v.js").modules,{iUdY:function(t,s,e){e.r(s);var a=e("KEq0"),i=e.n(a),r=e("YeA1"),d={name:"show-detail",props:{showList:Array,alias:String,kdtId:Number},computed:{formatedImages(){return this.showList.map(t=>i()(t.picturesList[0],"small"))}},methods:{showDetail(){Object(r.a)().dmc.navigate("BuyersShowList",{alias:this.alias,kdtId:this.kdtId})}},ud:!0},o=e("9ZMt");s.default=o.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/components/ShowDetail.js");$gwx66_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_29 || [];
function gz$gwx66_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showBuyerShows']],[[2,'>'],[[6],[[7],[3,'buyerShowList']],[3,'length']],[1,0]]])
Z([3,'c9f7b9'])
Z([[7],[3,'pageStyleCSS']])
Z([[7],[3,'alias']])
Z([3,'_tic'])
Z([[7],[3,'count']])
Z([[7],[3,'kdtId']])
Z(z[3])
Z(z[4])
Z(z[6])
Z([[7],[3,'buyerShowList']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_29=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_29_1()
var hAG=_v()
_(r,hAG)
if(_oz(z,0,e,s,gg)){hAG.wxVkey=1
var oBG=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cCG=_mz(z,'a',['alias',3,'bind:_init',1,'count',2,'kdtId',3],[],e,s,gg)
_(oBG,cCG)
var oDG=_mz(z,'b',['alias',7,'bind:_init',1,'kdtId',2,'showList',3],[],e,s,gg)
_(oBG,oDG)
_(hAG,oBG)
}
hAG.wxXCkey=1
hAG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.wxml'] = [$gwx66_XC_29, './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.wxml'] = $gwx66_XC_29( './packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.js";define("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ZSDX",Object.assign({},require("~/v.js").modules,{ZSDX:function(t,s,e){e.r(s);var o=e("US/N"),h=e("YeA1"),i={name:"buyer-show-block",data:()=>({buyerShowList:[],count:0,kdtId:0,alias:"",shopConfig:{},pageStyleCSS:""}),computed:{showBuyerShows(){return!!this.shopConfig.showBuyerShows}},watch:{showBuyerShows(t){t&&this.getBuyerShows(this.alias)}},created(){Object(h.b)(this,["alias","kdtId","shopConfig","pageStyleCSS"],this)},methods:{getBuyerShows(t){Object(o.default)({path:"/wscgoods/buyer-show-info.json",data:{alias:t},options:{useCdn:!0},withCredentials:!0}).then(t=>{this.buyerShowList=t.list,this.count=t.count})}},ud:!0},a=e("9ZMt");s.default=a.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-buyer-show-block-local/rt/Widget.js");$gwx66_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_30 || [];
function gz$gwx66_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCombineGoods']])
Z([3,'c7c275'])
Z([[7],[3,'selectedSkuValues']])
Z([[7],[3,'capLayoutOpt']])
Z([3,'_tic'])
Z([3,'e286b'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'curList']])
Z(z[6])
Z(z[3])
Z(z[4])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[4])
Z([3,'c9dcaa'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_30=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_30_1()
var aFG=_v()
_(r,aFG)
if(_oz(z,0,e,s,gg)){aFG.wxVkey=1
var tGG=_n('view')
_rz(z,tGG,'class',1,e,s,gg)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,2,e,s,gg)){eHG.wxVkey=1
}
var bIG=_mz(z,'a',['_opt',3,'bind:_init',1,'customClass',2],[],e,s,gg)
var oJG=_v()
_(bIG,oJG)
var xKG=function(fMG,oLG,cNG,gg){
var oPG=_mz(z,'b',['_opt',10,'bind:_init',1,'itemIndex',2],[],fMG,oLG,gg)
var cQG=_mz(z,'c',['_opt',13,'bind:_init',1,'textClass',2],[],fMG,oLG,gg)
_(oPG,cQG)
_(cNG,oPG)
return cNG
}
oJG.wxXCkey=4
_2z(z,8,xKG,e,s,gg,oJG,'item','index','index')
_(tGG,bIG)
eHG.wxXCkey=1
_(aFG,tGG)
}
aFG.wxXCkey=1
aFG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.wxml'] = [$gwx66_XC_30, './packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.wxml'] = $gwx66_XC_30( './packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.js";define("packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("RSfW",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{RSfW:function(e,t,r){r.r(t);var a=r("YeA1"),s=r("jQ93"),c=r("MQ8E"),u={name:"combine-goods",data:()=>({curList:[],selectedSkuValues:null,capLayoutOpt:{type:"swipe",itemMargin:8,canUseScrollView:!1}}),computed:{subGoodsListTitle(){return this.selectedSkuValues?this.selectedSkuValues.map(e=>e.name).join(",")+"已包含:":""},showCombineGoods(){return this.curList.length>0}},created(){Object(a.b)(this,["curList","selectedSkuValues"]),Object(a.d)(this,{"sku:selected":e=>{var{selectedSkuComb:t,selectedSkuValues:r,skuObject:a}=e,{goodsCombineInfo:s={},skuData:c={}}=this.ctx.data,{comboGroupModels:u=[],isCombo:o=!1}=s;if(!o)return this.ctx.data.curList=[],void(this.ctx.data.showPlaceholder=!1);var i,{tree:l=[]}=a||c;if(i=l.length>0,r)this.ctx.data.selectedSkuValues=r;else{var{sku:n="[{}]"}=t||{},{v:d}=JSON.parse(n)[0]||{};this.ctx.data.selectedSkuValues=d&&[{name:d}]}if(t){var{id:h}=t,p=1===u.length?u[0]:u.find(e=>e.skuId===h);this.getCurList(p),this.ctx.data.showPlaceholder=!1}else i||1!==u.length?(this.ctx.data.curList=[],this.ctx.data.showPlaceholder=!0):(this.getCurList(u[0]),this.ctx.data.selectedSkuValues=[],this.ctx.data.showPlaceholder=!1)}})},methods:{getCurList(e){var{comboSubItemModels:t=[]}=e||{};try{var r=t.reduce((e,t)=>{if(0===t.isDisplay)return e;var{skuRelatedModels:r=[],picture:a="[]",propModels:u=[]}=t,o=[];u.forEach(e=>{var{textModels:t=[]}=e,r=t.map(e=>e.textName);o.push(r)});var i=JSON.parse(a);return r.forEach(r=>{var a=Object(s.a)(c.a),{sku:u,combineNum:l=0}=r,n=(u&&JSON.parse(u)||[]).map(e=>e.v).concat(o).join(";");a.titleOpt.title=t.title+" ×"+l,a.subTitleOpt.title=n?n+";":"",a.imgOpt.src=i[0].url,e.push(a)}),e},[]);this.ctx.data.curList=r}catch(e){this.ctx.data.curList=[]}}},ud:!0},o=r("9ZMt");t.default=o.default.component(u)},jQ93:function(e,t,r){var a=r("rmWm"),s=r.n(a).a,c=r("YIkY"),u=r.n(c).a;function o(e){return!0==(null!=(t=e)&&"object"==typeof t&&!1===Array.isArray(t))&&"[object Object]"===Object.prototype.toString.call(e);var t}var i=function(e){var t,r;return!1!==o(e)&&"function"==typeof(t=e.constructor)&&!1!==o(r=t.prototype)&&!1!==r.hasOwnProperty("isPrototypeOf")};t.a=function(e){var t,r=u(e);if("object"!==r&&"array"!==r)return s(e);for(var a=[],c=[{value:e,key:void 0,ctx:null}],o=function(){var e=c.shift(),{value:r,key:o,ctx:l}=e;a.forEach(e=>{if(e===r)throw new Error("Deep copy circular structure")});var{value:n,needCycle:d}=function(e){switch(u(e)){case"object":return i(e)?{value:new e.constructor,needCycle:!0}:{value:e,needCycle:!1};case"array":return{value:new e.constructor,needCycle:!0};default:return{value:s(e),needCycle:!1};}}(r);l?l[o]=n:t=n,d&&a.push(r),d&&Object.keys(r).forEach(e=>{c.push({value:r[e],key:e,ctx:n})})};c.length>0;)o();return t}}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/rt/Widget.js");$gwx66_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_31 || [];
function gz$gwx66_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPlaceholder']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_31=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_31_1()
var lSG=_v()
_(r,lSG)
if(_oz(z,0,e,s,gg)){lSG.wxVkey=1
}
lSG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.wxml'] = [$gwx66_XC_31, './packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.wxml'] = $gwx66_XC_31( './packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.js";define("packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("a1d/",Object.assign({},require("~/v.js").modules,{"a1d/":function(e,r,a){a.r(r);var t=a("YeA1"),d={data:()=>({showPlaceholder:!1}),created(){Object(t.b)(this,["showPlaceholder"])},ud:!0},s=a("9ZMt");r.default=s.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-combine-goods-block-local/widgets/rt/CombineGoodsPlaceholder.js");$gwx66_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_32 || [];
function gz$gwx66_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[4],[[5],[[5],[1,'arrival-common-tag__inner']],[[7],[3,'innerClass']]]])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[2])
Z([[7],[3,'innerStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_32=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_32_1()
var tUG=_mz(z,'a',['bind:_init',0,'customClass',1,'hairline',1,'plain',2,'style',3],[],e,s,gg)
var eVG=_n('slot')
_(tUG,eVG)
_(r,tUG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.wxml'] = [$gwx66_XC_32, './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.wxml'] = $gwx66_XC_32( './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.js";define("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aoBq",Object.assign({},require("~/v.js").modules,{aoBq:function(e,t,n){n.r(t);var r={name:"common-tag",mixins:[n("KrsW").b.externalClassesMixin(["custom-class","container-class","inner-class"])],props:{customStyle:String,containerStyle:String,innerStyle:String,themeTag:Object},ud:!0},s=n("9ZMt");t.default=s.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/CommonTag.js");$gwx66_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_33 || [];
function gz$gwx66_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'c2dae9'])
Z([3,'item'])
Z([[7],[3,'addressList']])
Z([3,'id'])
Z(z[0])
Z([3,'_p'])
Z([1,false])
Z([3,'d9be0'])
Z([[8],'tap',[[9],[[8],'en',[1,'onSelectListItem']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'icon'])
Z([3,'c46602'])
Z([[2,'==='],[[7],[3,'selectedId']],[[6],[[7],[3,'item']],[3,'id']]])
Z(z[0])
Z([3,'d98b6'])
Z([3,'checked'])
Z([3,'18'])
Z(z[0])
Z([3,'#969799'])
Z([3,'circle'])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'isDefault']])
Z(z[0])
Z([3,'e4d23 c95c34'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[24])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_33=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_33_1()
var oXG=_mz(z,'a',['bind:_init',0,'class',1],[],e,s,gg)
var xYG=_v()
_(oXG,xYG)
var oZG=function(c2G,f1G,h3G,gg){
var c5G=_mz(z,'b',['bind:_init',5,'bind:tap',1,'border',2,'customClass',3,'data-t',4],[],c2G,f1G,gg)
var l7G=_n('view')
_rz(z,l7G,'slot',10,c2G,f1G,gg)
var a8G=_n('view')
_rz(z,a8G,'class',11,c2G,f1G,gg)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,12,c2G,f1G,gg)){t9G.wxVkey=1
var e0G=_mz(z,'c',['bind:_init',13,'class',1,'name',2,'size',3],[],c2G,f1G,gg)
_(t9G,e0G)
}
else{t9G.wxVkey=2
var bAH=_mz(z,'c',['bind:_init',17,'color',1,'name',2,'size',3],[],c2G,f1G,gg)
_(t9G,bAH)
}
t9G.wxXCkey=1
t9G.wxXCkey=3
t9G.wxXCkey=3
_(l7G,a8G)
_(c5G,l7G)
var o6G=_v()
_(c5G,o6G)
if(_oz(z,21,c2G,f1G,gg)){o6G.wxVkey=1
var oBH=_mz(z,'d',['bind:_init',22,'customClass',1,'hairline',2,'plain',3,'type',4],[],c2G,f1G,gg)
_(o6G,oBH)
}
o6G.wxXCkey=1
o6G.wxXCkey=3
_(h3G,c5G)
return h3G
}
xYG.wxXCkey=4
_2z(z,3,oZG,e,s,gg,xYG,'item','index','id')
_(r,oXG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.wxml'] = [$gwx66_XC_33, './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.wxml'] = $gwx66_XC_33( './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("wcPn",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{wcPn:function(e,t,r){r.r(t);var s=r("38pn"),c={props:{addressList:Array,selectedId:Number,themeTag:Object},methods:{onSelectListItem(e){this.$emit("selected",Object(s.c)(e))}},ud:!0},d=r("9ZMt");t.default=d.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/address-selector/index.js");$gwx66_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_34 || [];
function gz$gwx66_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'d5585'])
Z([[7],[3,'activeTabIndex']])
Z([1,true])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'c431be'])
Z([3,'tabs'])
Z([[8],'tap',[[8],'en',[1,'onChangeTab']]])
Z([[7],[3,'pid']])
Z([3,'item'])
Z([[7],[3,'tabList']])
Z([3,'key'])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'disabled']])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'title']])
Z(z[3])
Z([3,'c2dae9'])
Z(z[10])
Z([[7],[3,'activeTabList']])
Z([3,'code'])
Z(z[3])
Z(z[4])
Z(z[5])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[[6],[[7],[3,'activeTabSelectedItem']],[3,'code']]],[1,'c84668'],[1,'']])
Z([[8],'tap',[[9],[[8],'en',[1,'onSelectListItem']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[[6],[[7],[3,'activeTabSelectedItem']],[3,'code']]])
Z([3,'right-icon'])
Z(z[3])
Z([3,'success'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_34=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_34_1()
var oDH=_n('view')
_rz(z,oDH,'class',0,e,s,gg)
var fEH=_mz(z,'a',['active',1,'animated',1,'bind:_init',2,'bind:tap',3,'border',4,'customClass',5,'data-ref',6,'data-t',7,'pid',8],[],e,s,gg)
var cFH=_v()
_(fEH,cFH)
var hGH=function(cIH,oHH,oJH,gg){
var aLH=_mz(z,'b',['bind:_init',13,'disabled',1,'pid',2,'title',3],[],cIH,oHH,gg)
_(oJH,aLH)
return oJH
}
cFH.wxXCkey=4
_2z(z,11,hGH,e,s,gg,cFH,'item','index','key')
_(oDH,fEH)
var tMH=_mz(z,'c',['bind:_init',17,'class',1],[],e,s,gg)
var eNH=_v()
_(tMH,eNH)
var bOH=function(xQH,oPH,oRH,gg){
var cTH=_mz(z,'d',['bind:_init',22,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'title',5],[],xQH,oPH,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,28,xQH,oPH,gg)){hUH.wxVkey=1
var oVH=_n('view')
_rz(z,oVH,'slot',29,xQH,oPH,gg)
var cWH=_mz(z,'e',['bind:_init',30,'name',1],[],xQH,oPH,gg)
_(oVH,cWH)
_(hUH,oVH)
}
hUH.wxXCkey=1
hUH.wxXCkey=3
_(oRH,cTH)
return oRH
}
eNH.wxXCkey=4
_2z(z,20,bOH,e,s,gg,eNH,'item','index','code')
_(oDH,tMH)
_(r,oDH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.wxml'] = [$gwx66_XC_34, './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.wxml'] = $gwx66_XC_34( './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("sF7g",Object.assign({},require("~/v.js").modules,{sF7g:function(e,t,a){a.r(t);var r=a("Fcif"),s=[],i={props:{areaList:Array},data:()=>({pid:"region-selector-"+Math.random(),selectedArea:[],activeTabIndex:0}),computed:{tabList(){var{selectedArea:e,nextTabIndex:t}=this;return e.map((e,a)=>({key:a,title:e.name,disabled:!e.code&&a!==t}))},nextTabIndex(){var{selectedArea:e}=this;return e.findIndex(e=>{var{code:t}=e;return!t})},activeTabList(){var{areaList:e,selectedArea:t,activeTabIndex:a}=this,r=e[a];if(0===a)return r;var s=a-1,{code:i}=t[s];return r.filter(e=>{var{parent:t}=e;return t===i})},activeTabSelectedItem(){var{selectedArea:e,activeTabIndex:t}=this;return e[t]||{code:"0",name:"",parent:""}}},mounted(){var e=["省份/地区","城市","区/县","街道/乡镇"];s=Array.from(this.areaList,(t,a)=>({code:"",name:e[a]||"",parent:""})),this.selectedArea=[...s]},methods:{onChangeTab(e){this.activeTabIndex=e.name},onSelectListItem(e){var{tabList:t,activeTabIndex:a,nextTabIndex:i}=this;if(this.selectedArea.splice(a,1,Object(r.a)({},e)),a!==i){var n=[...this.selectedArea.slice(0,a+1),...s.slice(a+1)];this.selectedArea=n}a<t.length-1&&this.onChangeTab({name:a+1}),this.$emit("selected",this.selectedArea)},updateView(){var e,t;null==(e=this.$refs)||null==(t=e.tabs)||t.resize()}},ud:!0},n=a("9ZMt");t.default=n.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/region-selector/index.js");$gwx66_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_35 || [];
function gz$gwx66_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([3,'c4f1d6'])
Z([3,'height: 80%; padding-bottom: 12px;'])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'afterEnter',[[8],'en',[1,'onShow']]]])
Z([[7],[3,'duration']])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'showPopup']])
Z(z[0])
Z(z[1])
Z([3,'b76f9'])
Z([[8],'tap',[[8],'en',[1,'onClose']]])
Z([3,'cross'])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SELECTOR_TYPE']],[3,'region']]])
Z([[7],[3,'areaList']])
Z(z[0])
Z(z[1])
Z([3,'regionSelector'])
Z([[8],'selected',[[8],'en',[1,'onRegionSelected']]])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SELECTOR_TYPE']],[3,'address']]])
Z([[7],[3,'userAddressList']])
Z(z[0])
Z(z[1])
Z([[8],'selected',[[8],'en',[1,'onAddressSelected']]])
Z([[7],[3,'selectedAddressId']])
Z([[7],[3,'themeTag']])
Z(z[21])
Z(z[0])
Z(z[1])
Z(z[8])
Z([3,'c110db'])
Z([[8],'tap',[[8],'en',[1,'onButtonClick']]])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_35=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_35_1()
var lYH=_mz(z,'a',['bind:_init',0,'bind:after-enter',1,'bind:close',1,'customClass',2,'customStyle',3,'data-t',4,'duration',5,'position',6,'round',7,'show',8],[],e,s,gg)
var e2H=_mz(z,'c',['bind:_init',10,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(lYH,e2H)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,15,e,s,gg)){aZH.wxVkey=1
var b3H=_mz(z,'d',['areaList',16,'bind:_init',1,'bind:selected',2,'data-ref',3,'data-t',4],[],e,s,gg)
_(aZH,b3H)
}
else if(_oz(z,21,e,s,gg)){aZH.wxVkey=2
var o4H=_mz(z,'e',['addressList',22,'bind:_init',1,'bind:selected',2,'data-t',3,'selectedId',4,'themeTag',5],[],e,s,gg)
_(aZH,o4H)
}
var t1H=_v()
_(lYH,t1H)
if(_oz(z,28,e,s,gg)){t1H.wxVkey=1
var x5H=_mz(z,'b',['bind:_init',29,'bind:tap',1,'block',2,'customClass',3,'data-t',4],[],e,s,gg)
_(t1H,x5H)
}
aZH.wxXCkey=1
aZH.wxXCkey=3
aZH.wxXCkey=3
t1H.wxXCkey=1
t1H.wxXCkey=3
_(r,lYH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.wxml'] = [$gwx66_XC_35, './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.wxml'] = $gwx66_XC_35( './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HTLt",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"/+Uc":function(e,t,s){s.d(t,"b",function(){return o}),s.d(t,"a",function(){return u});var i=s("US/N"),n=s("Uol7");var r=null;function o(){return null==r?Object(i.requestUseCdn)({origin:"cashier",withCredentials:!0,method:"GET",path:"/wsctrade/uic/address/getAllRegion.json",data:{showOversea:!0},config:n.a}).then(function(e){return r=e,e}):Promise.resolve(r)}function u(e){return e=String(e),o().then(function(t){var s=t.county_list,i=t.city_list,n=t.province_list[1e4*Math.floor(e/1e4)]||"",r=i[100*Math.floor(e/100)]||"",o=s[e]||"";return"9"===e[0]?{country:r,province:o,areaCode:e}:{province:n,city:r,county:o,areaCode:e}})}},"7lfQ":function(e,t,s){s.d(t,"a",function(){return n});var i=s("9ZMt");t.b=function(e){return new Promise(function(t,s){i.default.$native.getSetting({success:function(n){n.authSetting[e]?t():i.default.$native.authorize({scope:e,success:t,fail:s})},fail:s})})};var n=function(e){return new Promise(function(t,s){i.default.$native.getSetting({success:function(s){s.authSetting[e]?t(!0):t(!1)},fail:s})})}},HTLt:function(e,t,s){s.r(t);var i=s("Tewj"),n=s("38pn"),r=s("8cCh"),o=s("cibE"),u=s("QfO8"),a={region:"region",address:"address"},c="close",d="select",l="passport-tee-login-end",h={props:{show:Boolean,selectedItem:Object,themeTag:Object,duration:{type:Number,default:300}},data:()=>({SELECTOR_TYPE:a,showPopup:!1,type:a.address,areaList:[],userAddressList:[]}),computed:{title(){return this.type===a.region?"请选择所在地区":this.type===a.address?"请选择收货地址":""},selectedAddressId(){var{id:e}=this.selectedItem;return e}},watch:{show(e,t){e&&!t?(this.showPopup=!0,this.userAddressList.length>0?this.switchSelectorType(a.address):this.switchSelectorType(a.region)):!e&&t&&(this.showPopup=!1)}},mounted(){this.addEventListener(),this.requests()},destroyed(){i.default.off(l,this.requests)},methods:{requests(){var e=[r.a.getAreaList(),r.a.getUserAddressList()];Promise.all(e).then(e=>{var[t,s]=e;t&&(this.areaList=Object(n.b)(t)),s&&(this.userAddressList=s)})},addEventListener(){i.default.on(l,this.requests)},switchSelectorType(e){e===a.region?u.a.showRegionPopup():e===a.address&&u.a.showAddressPopup(),this.type=e},onClose(){this.$emit(c)},onShow(){this.type===a.region&&this.updateView()},onSelect(e){this.$emit(d,e)},onRegionSelected(e){u.a.clickRegionPopup();var[t,s,i]=e;if(i.code){var n={province:t,city:s,county:i};o.a.set(n),this.onSelect(n),this.onClose()}},onAddressSelected(e){u.a.clickAddressPopup();var{county:t}=e;t.code&&(o.a.set(e),this.onSelect(e),this.onClose())},onButtonClick(){this.switchSelectorType(a.region),this.$nextTick(()=>{this.updateView()})},updateView(){setTimeout(()=>{var e,t;return null==(e=this.$refs)||null==(t=e.regionSelector)?void 0:t.updateView()},300)}},ud:!0},f=s("9ZMt");t.default=f.default.component(h)},Hrzu:function(e,t,s){s.d(t,"a",function(){return u});var i=s("US/N"),n=s("Uol7");function r(){return Object(i.default)({origin:"cashier",withCredentials:!0,method:"POST",path:"/wsctrade/uic/address/getAddressList.json",config:n.a})}var o=[],u=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return!e&&o.length>0?Promise.resolve(o):r().then(function(e){return o=e,e}).catch(function(){return o=[],[]})}},U6vv:function(e,t,s){s.d(t,"a",function(){return n});var i=s("US/N");function n(e){return Object(i.default)({origin:"cashier",withCredentials:!0,path:"/wsctrade/location/getRegionModelByName.json",method:"GET",data:{lat:e.lat,lon:e.lng}})}},Uol7:function(e,t,s){s.d(t,"a",function(){return i});var i={skipKdtId:!0,skipShopInfo:!0}}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/components/selector-popup/index.js");$gwx66_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_36 || [];
function gz$gwx66_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'arrival-time'])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'arrival-time__block'])
Z([[8],'tap',[[8],'en',[1,'onCellClick']]])
Z([1,true])
Z([3,'配送'])
Z([3,'arrival-time__title'])
Z([[7],[3,'showTime']])
Z([3,'arrival-time__time'])
Z([[7],[3,'tagName']])
Z(z[2])
Z([3,'tag'])
Z([3,'border-radius: 2px;'])
Z([[7],[3,'themeTag']])
Z([[7],[3,'showTips']])
Z(z[2])
Z(z[3])
Z([3,'#969799'])
Z([3,'arrival-time__tips-icon'])
Z([[8],'tap',[[9],[[8],'en',[1,'onTipsClick']],[[8],'et',[1,'stop']]]])
Z([3,'info-o'])
Z([3,'14'])
Z(z[2])
Z(z[3])
Z(z[3])
Z([[9],[[8],'select',[[8],'en',[1,'onPopupSelect']]],[[8],'close',[[8],'en',[1,'onPopupClose']]]])
Z([[7],[3,'region']])
Z([[7],[3,'showPopup']])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_36=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_36_1()
var f7H=_v()
_(r,f7H)
if(_oz(z,0,e,s,gg)){f7H.wxVkey=1
var c8H=_n('view')
_rz(z,c8H,'class',1,e,s,gg)
var h9H=_mz(z,'a',['bind:_init',2,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'title',6,'titleClass',7],[],e,s,gg)
var o0H=_v()
_(h9H,o0H)
if(_oz(z,10,e,s,gg)){o0H.wxVkey=1
var cAI=_n('view')
_rz(z,cAI,'class',11,e,s,gg)
var oBI=_v()
_(cAI,oBI)
if(_oz(z,12,e,s,gg)){oBI.wxVkey=1
var aDI=_mz(z,'c',['bind:_init',13,'class',1,'containerStyle',2,'themeTag',3],[],e,s,gg)
_(oBI,aDI)
}
var lCI=_v()
_(cAI,lCI)
if(_oz(z,17,e,s,gg)){lCI.wxVkey=1
var tEI=_mz(z,'b',['bind:_init',18,'catch:tap',1,'color',2,'customClass',3,'data-t',4,'name',5,'size',6],[],e,s,gg)
_(lCI,tEI)
}
oBI.wxXCkey=1
oBI.wxXCkey=3
lCI.wxXCkey=1
lCI.wxXCkey=3
_(o0H,cAI)
}
o0H.wxXCkey=1
o0H.wxXCkey=3
_(c8H,h9H)
var eFI=_mz(z,'d',['bind:_init',25,'bind:close',1,'bind:select',2,'data-t',3,'selectedItem',4,'show',5,'themeTag',6],[],e,s,gg)
_(c8H,eFI)
_(f7H,c8H)
}
f7H.wxXCkey=1
f7H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.wxml'] = [$gwx66_XC_36, './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.wxml'] = $gwx66_XC_36( './packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.js";define("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("t6rY",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"/+Uc":function(e,t,s){s.d(t,"b",function(){return a}),s.d(t,"a",function(){return r});var i=s("US/N"),n=s("Uol7");var o=null;function a(){return null==o?Object(i.requestUseCdn)({origin:"cashier",withCredentials:!0,method:"GET",path:"/wsctrade/uic/address/getAllRegion.json",data:{showOversea:!0},config:n.a}).then(function(e){return o=e,e}):Promise.resolve(o)}function r(e){return e=String(e),a().then(function(t){var s=t.county_list,i=t.city_list,n=t.province_list[1e4*Math.floor(e/1e4)]||"",o=i[100*Math.floor(e/100)]||"",a=s[e]||"";return"9"===e[0]?{country:o,province:a,areaCode:e}:{province:n,city:o,county:a,areaCode:e}})}},"7lfQ":function(e,t,s){s.d(t,"a",function(){return n});var i=s("9ZMt");t.b=function(e){return new Promise(function(t,s){i.default.$native.getSetting({success:function(n){n.authSetting[e]?t():i.default.$native.authorize({scope:e,success:t,fail:s})},fail:s})})};var n=function(e){return new Promise(function(t,s){i.default.$native.getSetting({success:function(s){s.authSetting[e]?t(!0):t(!1)},fail:s})})}},Hrzu:function(e,t,s){s.d(t,"a",function(){return r});var i=s("US/N"),n=s("Uol7");function o(){return Object(i.default)({origin:"cashier",withCredentials:!0,method:"POST",path:"/wsctrade/uic/address/getAddressList.json",config:n.a})}var a=[],r=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return!e&&a.length>0?Promise.resolve(a):o().then(function(e){return a=e,e}).catch(function(){return a=[],[]})}},U6vv:function(e,t,s){s.d(t,"a",function(){return n});var i=s("US/N");function n(e){return Object(i.default)({origin:"cashier",withCredentials:!0,path:"/wsctrade/location/getRegionModelByName.json",method:"GET",data:{lat:e.lat,lon:e.lng}})}},Uol7:function(e,t,s){s.d(t,"a",function(){return i});var i={skipKdtId:!0,skipShopInfo:!0}},t6rY:function(e,t,s){s.r(t);var i=s("AGZf"),n=s("YeA1"),o=s("QNtA"),a=s.n(o),r=s("LKlL"),d=s.n(r),u=s("9+gc"),h=s.n(u),c=s("38pn"),l=s("j1X+"),p=s("8cCh"),f=s("QfO8"),m=s("+BXj"),g=s("x/ZN"),w={data:()=>({inWhiteList:!1,showComponent:!1,showTime:!1,showDefaultTimeTips:!1,showPopup:!1,showTips:!1,isAddressManualSelected:!1,isIphone:Object(c.a)(),region:{province:{code:"",name:""},city:{code:"",name:""},county:{code:"",name:""},id:void 0,detail:"",latitude:0,longitude:0},timeDesc:null,addressDesc:"选择地区查看预计送达时间",tagIndex:null,formattedAddress:"",themeTag:{}}),computed:{show(){return this.inWhiteList&&this.showComponent},showDefaultAddressTips(){var{province:e,city:t,county:s}=this.region;return!(e.code&&t.code&&s.code)},address(){if(this.showDefaultAddressTips)return"";var{province:e,city:t,county:s,detail:i}=this.region,n=e.name+" "+t.name+" "+s.name;return i&&(n+=" "+i),n},addressClass(){var e=["address"];return this.showDefaultAddressTips&&e.push("address-tips"),!this.showDefaultAddressTips&&!this.isIphone&&e.push("address__ellipsis-reverse"),e.join(" ")},tagName(){var e=null;return null!==this.tagIndex&&(e=m.a.getTagName(this.tagIndex)),e}},watch:{show(e,t){e&&!t&&f.a.showComponent()},showDefaultAddressTips(e){e&&f.a.showAddressShouldSelect(),e||f.a.showAddress()},showDefaultTimeTips(e){e&&f.a.showAddressNotSupported()},tagIndex(e){null!==e&&f.a.showTags(e)},address(){this.formatAddress()}},created(){Object(n.b)(this,["logisticsTimeliness","goodsBaseInfo","themeTag"]),Object(n.d)(this,{goodsSetupReady:this.init})},mounted(){},destroyed(){p.a.destroyed(),l.a.destroyed(),f.a.destroyed()},methods:{init(){p.a.init(this.ctx),l.a.init(this.ctx),f.a.init(this.ctx),g.a.inWhiteList().then(e=>{if(this.inWhiteList=e,this.inWhiteList){var{showDeliveryModule:t=!1}=this.logisticsTimeliness||{};t&&p.a.getUserAddress().then(this.processUserAddress).then(()=>new Promise(e=>setTimeout(e,1e3))).then(this.formatAddress)}})},processUserAddress(e){var{buyerAddressInfo:t={}}=this.logisticsTimeliness,{provinceName:s,cityName:i,countyName:n,addressDetail:o}=t;if(e){var{province:a,city:r,county:d,latitude:u,longitude:h}=e;this.updateRegion(e),""+a.name+r.name+d.name==""+s+i+n?this.updateShowState(this.logisticsTimeliness):this.updateTimelinessInfo(d.code,u,h)}else{if(s&&i&&n){var c=s+" "+i+" "+n;o&&(c+=" "+o),this.updateAddressDesc(c)}this.updateShowState(this.logisticsTimeliness)}return this.showDefaultAddressTips&&f.a.showAddressShouldSelect(),Promise.resolve()},updateTimelinessInfo(e,t,s){var i,n,o={alias:(null==(i=this.ctx.data)||null==(n=i.goodsBaseInfo)?void 0:n.alias)||0,buyerRegionId:e};return t&&s&&(o.lat=t,o.lon=s),g.a.getTimelinessInfo(o).then(this.updateShowState).catch(()=>{this.showTime=!1})},updateShowState(e){var{showDeliveryModule:t=!1,showDeliveryTime:s=!1,estimateDeliveryTimeDesc:i,estimateDeliveryLabel:n=-1,estimateDeliveryTime:o,calculateWay:r}=e;if(this.showComponent=t,this.showTime=s,this.timeDesc=i,this.tagIndex=n,this.showTips=!!r,!s&&i?(this.showTime=!0,this.showDefaultTimeTips=!0):this.showDefaultTimeTips=!1,o&&-1===n){var u=a()(o,"YYYY-MM-DD");this.tagIndex=[3,4,5,6,7,8,9,10].find(e=>d()(u,h()(e,new Date)))}this.showTime&&!this.showDefaultTimeTips&&f.a.showTime(this.showTips,this.tagIndex)},updateRegion(e){this.region=e},updateAddressDesc(e){this.addressDesc=e},onCellClick(){this.showDefaultAddressTips?(f.a.clickAddressShouldSelect(),l.a.authorizeLocation().then(()=>(this.updateAddressDesc("正在定位，请稍候..."),l.a.getCurrentRegion())).then(e=>{this.updateAddressDesc("选择地区查看预计送达时间");var{county:t,latitude:s,longitude:i}=e;this.updateRegion(e),this.updateTimelinessInfo(t.code,s,i)}).catch(()=>{this.updateAddressDesc("选择地区查看预计送达时间"),this.onPopupShow()})):(f.a.clickAddress(),this.onPopupShow())},onTipsClick(){Object(i.a)({message:"送达时间为智能预测，仅供参考；\n最终送达时间请以实际签收为准。",duration:3e3,forbidClick:!0})},onPopupShow(){this.showPopup=!0},onPopupClose(){this.showPopup=!1},onPopupSelect(e){this.isAddressManualSelected=!0,this.updateRegion(e);var{county:t,latitude:s,longitude:i}=e;this.updateTimelinessInfo(t.code,s,i)},formatAddress(){var{address:e}=this;this.isIphone||(this.formattedAddress=e)}},ud:!0},v=s("9ZMt");t.default=v.default.component(w)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-estimated-arrival-time-local/rt/Main.js");$gwx66_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_37 || [];
function gz$gwx66_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[6],[[7],[3,'couponIntroOpt']],[3,'showCouponIntro']])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-53']],[[2,'==='],[[7],[3,'rmId']],[1,'b33-18']]])
Z(z[0])
Z([[7],[3,'rmId']])
Z([[6],[[7],[3,'couponIntroOpt']],[3,'skuCouponIntroDetail']])
Z(z[0])
Z([[6],[[7],[3,'ecardIntroOpt']],[3,'show']])
Z(z[2])
Z(z[0])
Z([[7],[3,'ecardIntroOpt']])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_37=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_37_1()
var oHI=_n('view')
var xII=_v()
_(oHI,xII)
if(_oz(z,1,e,s,gg)){xII.wxVkey=1
var fKI=_v()
_(xII,fKI)
if(_oz(z,2,e,s,gg)){fKI.wxVkey=1
var cLI=_mz(z,'b',['bind:_init',3,'rmId',1,'skuCouponIntroDetail',2],[],e,s,gg)
_(fKI,cLI)
}
fKI.wxXCkey=1
fKI.wxXCkey=3
}
var oJI=_v()
_(oHI,oJI)
if(_oz(z,7,e,s,gg)){oJI.wxVkey=1
var hMI=_v()
_(oJI,hMI)
if(_oz(z,8,e,s,gg)){hMI.wxVkey=1
var oNI=_mz(z,'a',['bind:_init',9,'opt',1,'rmId',2],[],e,s,gg)
_(hMI,oNI)
}
hMI.wxXCkey=1
hMI.wxXCkey=3
}
xII.wxXCkey=1
xII.wxXCkey=3
oJI.wxXCkey=1
oJI.wxXCkey=3
_(r,oHI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.wxml'] = [$gwx66_XC_37, './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.wxml'] = $gwx66_XC_37( './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.js";define("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("5IAc",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"5IAc":function(t,e,o){o.r(e);var r=o("Fcif"),i=o("VmHG"),c=o("YeA1"),a=o("ub5p"),s={data(){return this.store=Object(a.a)(this.ctx),Object(i.c)(this,["goodsBaseInfo","goodsActivity","goodsSkuData","goodsMetaInfo"]),Object(r.a)({},Object(i.d)(this,["couponIntroOpt","ecardIntroOpt"]))},watch:{couponIntroOpt:{handler(t){t&&(this.ctx.data.couponIntroDetail=t.detail)},immediate:!0}},created(){Object(c.d)(this,{hideVirtualTicketIntro:this.store.hideVirtualTicketIntro})}},d=o("9ZMt");e.default=d.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/rt/Main.js");$gwx66_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_38 || [];
function gz$gwx66_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCouponIntro']])
Z([3,'fad58'])
Z([3,'_p'])
Z([3,'c1dee8'])
Z([[8],'tap',[[8],'en',[1,'jumpAvailableGoods']]])
Z([[2,'!'],[[7],[3,'isAllGoodsAvailable']]])
Z([3,'_tic'])
Z([3,'#979797'])
Z([3,'arrow'])
Z([3,'16px'])
Z([[7],[3,'instruction']])
Z([[7],[3,'showFoldBtn']])
Z(z[2])
Z([3,'c33bdc'])
Z([[8],'tap',[[8],'en',[1,'toggleFold']]])
Z(z[6])
Z(z[7])
Z([[2,'?:'],[[7],[3,'isFolded']],[1,'arrow-down'],[1,'arrow-up']])
Z([3,'14px'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_38=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_38_1()
var oPI=_v()
_(r,oPI)
if(_oz(z,0,e,s,gg)){oPI.wxVkey=1
var lQI=_n('view')
_rz(z,lQI,'class',1,e,s,gg)
var eTI=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var bUI=_v()
_(eTI,bUI)
if(_oz(z,5,e,s,gg)){bUI.wxVkey=1
var oVI=_mz(z,'a',['bind:_init',6,'color',1,'name',2,'size',3],[],e,s,gg)
_(bUI,oVI)
}
bUI.wxXCkey=1
bUI.wxXCkey=3
_(lQI,eTI)
var aRI=_v()
_(lQI,aRI)
if(_oz(z,10,e,s,gg)){aRI.wxVkey=1
}
var tSI=_v()
_(lQI,tSI)
if(_oz(z,11,e,s,gg)){tSI.wxVkey=1
var xWI=_mz(z,'view',['bind:tap',12,'class',1,'data-t',2],[],e,s,gg)
var oXI=_mz(z,'a',['bind:_init',15,'color',1,'name',2,'size',3],[],e,s,gg)
_(xWI,oXI)
_(tSI,xWI)
}
aRI.wxXCkey=1
tSI.wxXCkey=1
tSI.wxXCkey=3
_(oPI,lQI)
}
oPI.wxXCkey=1
oPI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.wxml'] = [$gwx66_XC_38, './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.wxml'] = $gwx66_XC_38( './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ZaGZ",Object.assign({},require("~/v.js").modules,{ZaGZ:function(o,t,e){e.r(t);var i=e("YeA1"),a={props:{skuCouponIntroDetail:{type:Object,default:null},themeVars:{type:String,default:""}},data:()=>({showFoldBtn:!1,isFolded:!0}),computed:{couponIntroDetail(){return this.skuCouponIntroDetail},showCouponIntro(){return!!this.skuCouponIntroDetail},isAllGoodsAvailable(){var{preferentialMode:o,applicableOnlineGoodsRangeType:t}=this.couponIntroDetail||{};return 3!==o&&t<=1},instruction(){var{description:o=""}=this.couponIntroDetail||{};return o}},methods:{toggleFold(){this.isFolded=!this.isFolded},jumpAvailableGoods(){if(!this.isAllGoodsAvailable){var{couponId:o,alias:t=""}=this.couponIntroDetail;Object(i.a)().dmc.navigate("GoodsGroup",{alias:t,group_id:o,pageType:"coupon"})}}},ud:!0},r=e("9ZMt");t.default=r.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/coupon-intro/rt/index.js");$gwx66_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_39 || [];
function gz$gwx66_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c454a4'])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'c3cc50'])
Z([[8],'tap',[[8],'en',[1,'triggerPop']]])
Z([1,true])
Z(z[1])
Z(z[2])
Z(z[3])
Z([3,'c341e4'])
Z([[8],'close',[[8],'en',[1,'hidePopUp']]])
Z([3,'bottom'])
Z(z[6])
Z(z[6])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'c1f5cb'])
Z([[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]])
Z(z[1])
Z(z[2])
Z([3,'c96ff0'])
Z([[8],'tap',[[8],'en',[1,'hidePopUp']]])
Z(z[6])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_39=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_39_1()
var cZI=_n('view')
_rz(z,cZI,'class',0,e,s,gg)
var h1I=_mz(z,'a',['bind:_init',1,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5],[],e,s,gg)
_(cZI,h1I)
var o2I=_mz(z,'c',['bind:_init',7,'bind:close',1,'closeable',2,'customClass',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var c3I=_mz(z,'view',['catch:tap',16,'class',1,'data-t',2],[],e,s,gg)
var o4I=_mz(z,'b',['bind:_init',19,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'type',5],[],e,s,gg)
_(c3I,o4I)
_(o2I,c3I)
_(cZI,o2I)
_(r,cZI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.wxml'] = [$gwx66_XC_39, './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.wxml'] = $gwx66_XC_39( './packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("XM+j",Object.assign({},require("~/v.js").modules,{"XM+j":function(e,t,r){r.r(t);var s={props:{opt:{type:Object,default:()=>({})}},data:()=>({show:!1,ruleLables:["有效期","生效时间","节假日","售后服务","其他说明"]}),methods:{triggerPop(){this.show=!0},hidePopUp(){this.show=!1}},ud:!0},o=r("9ZMt");t.default=o.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-goods-extra-block-local/widgets/ecard-intro/rt/index.js");$gwx66_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_40 || [];
function gz$gwx66_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showGoodsRanking']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'dddec'])
Z([[8],'tap',[[8],'en',[1,'jumpPage']]])
Z([1,true])
Z([3,'title'])
Z(z[1])
Z([3,'c6a126'])
Z([[2,'?:'],[[6],[[7],[3,'cloudConfig']],[3,'rankingIconUrl']],[[6],[[7],[3,'cloudConfig']],[3,'rankingIconUrl']],[[7],[3,'rankingIconUrl']]])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_40=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_40_1()
var a6I=_v()
_(r,a6I)
if(_oz(z,0,e,s,gg)){a6I.wxVkey=1
var t7I=_mz(z,'b',['bind:_init',1,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5],[],e,s,gg)
var e8I=_n('view')
_rz(z,e8I,'slot',7,e,s,gg)
var b9I=_mz(z,'a',['bind:_init',8,'class',1,'name',2],[],e,s,gg)
_(e8I,b9I)
_(t7I,e8I)
_(a6I,t7I)
}
a6I.wxXCkey=1
a6I.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml'] = [$gwx66_XC_40, './packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml'] = $gwx66_XC_40( './packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.js";define("packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("kYZp",Object.assign({},require("~/v.js").modules,{kYZp:function(o,n,i){i.r(n);var s=i("YeA1"),e=i("KDJo"),t=i("2xJD"),d={name:"goods-ranking",props:{cloudConfig:{type:Object,default:()=>({})}},data:()=>({kdtId:0,offlineId:0,goodsExtendInfo:{},shopConfig:{},shopMetaInfo:{},rankingIconUrl:"https://b.yzcdn.cn/public_files/1f015e822f082da52bb6516abfedc9ea.png"}),computed:{ranking(){var o,n;return(null==(o=this.goodsExtendInfo)||null==(n=o.HOT_RECOMMEND)?void 0:n.ranking)||0},isSimplifiedWsc(){var o;return(null==(o=this.shopConfig)?void 0:o.isSimplifiedWsc)||!1},showPersonalRecommendGoods(){var o;return(null==(o=this.shopConfig)?void 0:o.showPersonalRecommendGoods)||!1},showGoodsRanking(){var o=Object(e.e)(this.shopMetaInfo)||Object(t.d)(this.shopMetaInfo);return!this.hideGoodsRanking()&&!!Number(this.showPersonalRecommendGoods)&&this.ranking>0&&this.ranking<=20&&o&&!Number(this.isSimplifiedWsc)}},watch:{ranking(o){this.ctx.data.ranking=o},showGoodsRanking(o){this.ctx.data.showGoodsRanking=o}},created(){Object(s.b)(this,["kdtId","offlineId","goodsExtendInfo","shopConfig","shopMetaInfo"])},methods:{jumpPage(){this.ctx.dmc.navigate("GoodsShowcaseRanking",{kdtId:this.kdtId,oid:this.offlineId})},hideGoodsRanking:()=>!1},ud:!0},a=i("9ZMt");n.default=a.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.js");$gwx66_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_41 || [];
function gz$gwx66_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'availableStores']],[3,'length']],[1,0]])
Z([3,'c00705 c2f7e6'])
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'dfd71'])
Z([[8],'tap',[[8],'en',[1,'toggleRecommend']]])
Z([1,true])
Z([3,'查看其他门店商品'])
Z([3,'c7c3db'])
Z([3,'查看全部'])
Z([3,'c1ef57'])
Z([3,'item'])
Z([[7],[3,'availableStores']])
Z([3,'id'])
Z(z[4])
Z([3,'df85a'])
Z([[8],'tap',[[9],[[8],'en',[1,'jumpLink']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z(z[3])
Z([3,'c5a2f7'])
Z([3,'location-o'])
Z(z[3])
Z(z[4])
Z([3,'c7c071'])
Z([[8],'close',[[8],'en',[1,'toggleRecommend']]])
Z([3,'bottom'])
Z(z[7])
Z(z[7])
Z([[7],[3,'showRecommend']])
Z(z[29])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[3])
Z(z[4])
Z(z[17])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'name']])
Z(z[4])
Z([3,'c7f1f6'])
Z([[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]])
Z(z[3])
Z(z[4])
Z([3,'c3eb13'])
Z(z[6])
Z(z[7])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_41=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_41_1()
var xAJ=_v()
_(r,xAJ)
if(_oz(z,0,e,s,gg)){xAJ.wxVkey=1
var oBJ=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var fCJ=_mz(z,'a',['bind:_init',3,'bind:tap',1,'customClass',2,'data-t',3,'isLink',4,'title',5,'titleClass',6,'value',7,'valueClass',8],[],e,s,gg)
_(oBJ,fCJ)
var cDJ=_v()
_(oBJ,cDJ)
var hEJ=function(cGJ,oFJ,oHJ,gg){
var aJJ=_mz(z,'view',['bind:tap',15,'class',1,'data-t',2],[],cGJ,oFJ,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,18,cGJ,oFJ,gg)){tKJ.wxVkey=1
var eLJ=_mz(z,'d',['bind:_init',19,'class',1,'name',2],[],cGJ,oFJ,gg)
_(tKJ,eLJ)
}
tKJ.wxXCkey=1
tKJ.wxXCkey=3
_(oHJ,aJJ)
return oHJ
}
cDJ.wxXCkey=4
_2z(z,13,hEJ,e,s,gg,cDJ,'item','index','id')
var bMJ=_mz(z,'c',['bind:_init',22,'bind:close',1,'class',2,'data-t',3,'position',4,'round',5,'safeAreaInsetBottom',6,'show',7],[],e,s,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,30,e,s,gg)){oNJ.wxVkey=1
var xOJ=_n('view')
var oPJ=_v()
_(xOJ,oPJ)
var fQJ=function(hSJ,cRJ,oTJ,gg){
var oVJ=_mz(z,'a',['bind:_init',34,'bind:tap',1,'data-t',2,'isLink',3,'title',4],[],hSJ,cRJ,gg)
_(oTJ,oVJ)
return oTJ
}
oPJ.wxXCkey=4
_2z(z,32,fQJ,e,s,gg,oPJ,'item','index','id')
var lWJ=_mz(z,'view',['catch:tap',39,'class',1,'data-t',2],[],e,s,gg)
var aXJ=_mz(z,'b',['bind:_init',42,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'type',5],[],e,s,gg)
_(lWJ,aXJ)
_(xOJ,lWJ)
_(oNJ,xOJ)
}
oNJ.wxXCkey=1
oNJ.wxXCkey=3
_(oBJ,bMJ)
_(xAJ,oBJ)
}
xAJ.wxXCkey=1
xAJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.wxml'] = [$gwx66_XC_41, './packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.wxml'] = $gwx66_XC_41( './packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.js";define("packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("bFu6",Object.assign({},require("~/v.js").modules,{bFu6:function(e,t,s){s.r(t);var a=s("Fcif"),i=s("YeA1"),o={name:"multi-store-block",data:()=>({themeCSS:"",pageStyleCSS:"",multistore:{},showRecommend:!1,alias:""}),computed:{themeVars(){return this.themeCSS+this.pageStyleCSS},layoutStyle(){return"margin-bottom: "+this.recommendBottom},availableStores(){var{salableStores:e=[]}=this.multistore||{};return this.multistore.asyncGetLocationFinished?e:[]}},created(){Object(i.b)(this,["themeCSS","multistore","alias","pageStyleCSS"])},methods:{jumpLink(e){var{query:t}=e;this.ctx.dmc.redirectTo("GoodsDetail",Object(a.a)({},t,{alias:this.alias}))},toggleRecommend(){this.showRecommend=!this.showRecommend}},ud:!0},r=s("9ZMt");t.default=r.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-multi-store-block-local/rt/Widget.js");$gwx66_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_42 || [];
function gz$gwx66_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c66803 '],[[2,'?:'],[[7],[3,'isCurrentSoldOut']],[1,'d1719'],[1,'']]])
Z([[2,'&&'],[[7],[3,'showBorder']],[[2,'!'],[[7],[3,'isCurrentSoldOut']]]])
Z([3,'_tic'])
Z([3,'c718d5'])
Z([3,'success'])
Z([[7],[3,'preSku']])
Z([[7],[3,'nextSku']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_42=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_42_1()
var eZJ=_n('view')
_rz(z,eZJ,'class',0,e,s,gg)
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,1,e,s,gg)){b1J.wxVkey=1
var o4J=_mz(z,'a',['bind:_init',2,'class',1,'name',2],[],e,s,gg)
_(b1J,o4J)
}
var o2J=_v()
_(eZJ,o2J)
if(_oz(z,5,e,s,gg)){o2J.wxVkey=1
}
var x3J=_v()
_(eZJ,x3J)
if(_oz(z,6,e,s,gg)){x3J.wxVkey=1
}
b1J.wxXCkey=1
b1J.wxXCkey=3
o2J.wxXCkey=1
x3J.wxXCkey=1
_(r,eZJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.wxml'] = [$gwx66_XC_42, './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.wxml'] = $gwx66_XC_42( './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ULCg",Object.assign({},require("~/v.js").modules,{ULCg:function(r,t,e){e.r(t);var s=e("Fcif"),i=e("Nvad"),u={name:"sku-cover",props:{current:Number,skuList:Array,goodsBaseInfo:Object,goodsPriceInfo:Object},computed:{preSku(){var r;return Array.isArray(this.skuList)&&this.current>0&&(null==(r=this.skuList[this.current-1])?void 0:r.name)||""},nextSku(){var r;return Array.isArray(this.skuList)&&this.current<this.skuList.length-1&&(null==(r=this.skuList[this.current+1])?void 0:r.name)||""},isCurrentSoldOut:()=>!1,curSku(){var r=this.skuList[this.current]||{};return Object(s.a)({},r,{name:r.name||this.goodsBaseInfo.title||"",price:Object(i.b)(r.price||this.goodsPriceInfo.price||"")})},showBorder(){return!!this.curSku.ks}},methods:{toPre(){this.$emit("swipe",this.current-1)},toNext(){this.$emit("swipe",this.current+1)}},ud:!0},n=e("9ZMt");t.default=n.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/components/sku-cover/index.js");$gwx66_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_43 || [];
function gz$gwx66_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'background:#000;'])
Z([[8],'afterEnter',[[8],'en',[1,'handleAfterEnter']]])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([1,10008])
Z([[7],[3,'showComp']])
Z([3,'preview-image-swipe-wrap'])
Z([[7],[3,'pageVars']])
Z(z[0])
Z(z[1])
Z([3,'preview-image-swipe'])
Z([3,'previewImageSwipe'])
Z([[8],'change',[[8],'en',[1,'handleSwipeChange']]])
Z([[7],[3,'swiperHeight']])
Z([[7],[3,'current']])
Z(z[12])
Z([1,false])
Z([3,'index'])
Z([3,'url'])
Z([[7],[3,'urls']])
Z(z[19])
Z([[2,'&&'],[[7],[3,'show']],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]]])
Z(z[0])
Z(z[1])
Z([3,'preview-image-swipe-item'])
Z([[8],'scale',[[8],'en',[1,'onImageScale']]])
Z(z[12])
Z(z[15])
Z([[7],[3,'swiperWidth']])
Z([1,true])
Z([[7],[3,'url']])
Z(z[0])
Z(z[1])
Z([[6],[[7],[3,'closeIconProps']],[3,'class']])
Z([[8],'tap',[[9],[[8],'en',[1,'onClose']],[[8],'et',[1,'stop']]]])
Z([[6],[[7],[3,'closeIconProps']],[3,'name']])
Z([[2,'<='],[[7],[3,'imageScale']],[1,1.3]])
Z(z[1])
Z([3,'preview-image-swipe__footer'])
Z([[8],'tap',[[9],[[8],'en',[1,'']],[[8],'et',[1,'stop']]]])
Z(z[0])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'uiType']],[1,'NORMAL']],[[2,'!'],[[7],[3,'isNoStock']]]],[[2,'<='],[[7],[3,'imageScale']],[1,1.3]]])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-33']],[[2,'==='],[[7],[3,'rmId']],[1,'b33-19']]])
Z(z[0])
Z(z[1])
Z([[8],'bigButtonsClick',[[8],'en',[1,'handleBigButtonClick']]])
Z([[7],[3,'finalBigButtons']])
Z([[7],[3,'goodsBaseInfo']])
Z([[7],[3,'goodsPriceInfo']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'rmId']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'uiType']],[1,'SKU']],[[2,'!'],[[7],[3,'isNoStock']]]],[[2,'<='],[[7],[3,'imageScale']],[1,1.3]]])
Z(z[0])
Z(z[1])
Z(z[16])
Z([[8],'swipe',[[8],'en',[1,'onSwipe']]])
Z(z[49])
Z(z[50])
Z([[7],[3,'skuList']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_43=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_43_1()
var c6J=_mz(z,'b',['bind:_init',0,'bind:after-enter',1,'customStyle',1,'data-t',2,'position',3,'show',4,'zIndex',5],[],e,s,gg)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,7,e,s,gg)){h7J.wxVkey=1
var o8J=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var o0J=_mz(z,'d',['bind:_init',10,'bind:change',1,'class',2,'data-ref',3,'data-t',4,'height',5,'initialSwipe',6,'pid',7,'showIndicators',8],[],e,s,gg)
var lAK=_v()
_(o0J,lAK)
var aBK=function(eDK,tCK,bEK,gg){
var xGK=_mz(z,'e',['active',23,'bind:_init',1,'bind:scale',2,'class',3,'data-t',4,'pid',5,'rootHeight',6,'rootWidth',7,'showMenuByLongpress',8,'src',9],[],eDK,tCK,gg)
_(bEK,xGK)
return bEK
}
lAK.wxXCkey=4
_2z(z,21,aBK,e,s,gg,lAK,'url','index','index')
_(o8J,o0J)
var oHK=_mz(z,'c',['bind:_init',33,'catch:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(o8J,oHK)
var c9J=_v()
_(o8J,c9J)
if(_oz(z,38,e,s,gg)){c9J.wxVkey=1
var fIK=_mz(z,'view',['catch:tap',39,'class',1,'data-t',2],[],e,s,gg)
var cJK=_v()
_(fIK,cJK)
if(_oz(z,43,e,s,gg)){cJK.wxVkey=1
var oLK=_v()
_(cJK,oLK)
if(_oz(z,44,e,s,gg)){oLK.wxVkey=1
var cMK=_mz(z,'a',['bind:_init',45,'bind:big-buttons-click',1,'data-t',2,'finalBigButtons',3,'goodsBaseInfo',4,'goodsPriceInfo',5,'kdtId',6,'rmId',7],[],e,s,gg)
_(oLK,cMK)
}
oLK.wxXCkey=1
oLK.wxXCkey=3
}
var hKK=_v()
_(fIK,hKK)
if(_oz(z,53,e,s,gg)){hKK.wxVkey=1
var oNK=_mz(z,'f',['bind:_init',54,'bind:swipe',1,'current',2,'data-t',3,'goodsBaseInfo',4,'goodsPriceInfo',5,'skuList',6],[],e,s,gg)
_(hKK,oNK)
}
cJK.wxXCkey=1
cJK.wxXCkey=3
hKK.wxXCkey=1
hKK.wxXCkey=3
_(c9J,fIK)
}
c9J.wxXCkey=1
c9J.wxXCkey=3
_(h7J,o8J)
}
h7J.wxXCkey=1
h7J.wxXCkey=3
_(r,c6J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.wxml'] = [$gwx66_XC_43, './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.wxml'] = $gwx66_XC_43( './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.js";define("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("bxsc",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{bxsc:function(e,t,i){i.r(t);var s=i("Fcif"),r=i("9ZMt"),a=i("MLLI"),o=i("YeA1"),h=i("a0gO"),n=i("mh02"),u=i("QhQU"),c={name:"preview-image-block",logicData:()=>({systemInfo:{},skuData:{}}),data:()=>({show:!1,showComp:!1,current:0,urls:[],uiType:"",swiperWidth:0,swiperHeight:0,goodsBaseInfo:{},goodsPriceInfo:{},finalBigButtons:[],isNoStock:!1,skuList:[],imageScale:1,kdtId:0,pageVars:""}),computed:{noneSku(){return this.skuData.noneSku},largeImageMode(){var e=this.skuData.tree||[];return!this.noneSku&&!(!e[0]||!e[0].largeImageMode)},goodsPrice(){var e=(this.skuData.list||[]).map(e=>e.price);return Object(n.b)(e)},top(){var{statusBarHeight:e}=this.systemInfo,t="web"===r.default.getEnv()?0:u.a;return r.default.style.useTpx(t+e+16)},navRect(){var{top:e,bottom:t}=Object(n.a)();return{top:r.default.style.useTpx(e||16),height:r.default.style.useTpx(t-e||24)}},closeIconProps:()=>"web"===r.default.getEnv()?{class:"preview-image-swipe-navbar__close",name:"clear"}:{class:"preview-image-swipe-navbar__close--left",name:"cross"}},created(){this.init(),Object(o.b)(this,["goodsBaseInfo","goodsPriceInfo","finalBigButtons","skuData","isNoStock","kdtId","pageVars"]),Object(o.d)(this,{"preview-image":e=>{var{urls:t=[],current:i=0,uiType:r,imageList:a}=e,o={name:this.goodsBaseInfo.title,imgUrl:this.goodsBaseInfo.picture};if(r===u.b.SKU){var h=a||this.filterImageListFromTree();h=this.noneSku?[Object(s.a)({},o,{price:this.goodsPriceInfo.price})]:this.largeImageMode?h:[Object(s.a)({},o,{price:this.goodsPrice}),...h],this.skuList=h,this.urls=this.skuList.map(e=>e.imgUrl)}else this.urls=t;Array.isArray(this.urls)&&this.urls.length>0&&(this.uiType=r,this.current=i,this.show=!0,this.showComp=!0,this.swipeTo(i))}})},methods:{init(){Object(a.a)().then(e=>{this.systemInfo=e,this.setSwiperHeight()})},getSwipe(){return this.$refs.previewImageSwipe},setSwiperHeight(){var{windowWidth:e,windowHeight:t,screenWidth:i,screenHeight:s}=this.systemInfo;this.swiperWidth="web"===r.default.getEnv()?e:i;var a=Object(h.isNewIphone)()?34:0;this.swiperHeight=s-a},resizeSwipe(){this.setSwiperHeight(),this.$nextTick(()=>{var e;null==(e=this.getSwipe())||e.resize()})},handleAfterEnter(){this.resizeSwipe()},handleSwipeChange(e){this.current=e},onClose(){this.ctx.event.emit("preview-image:updated-current",this.current),this.show=!1},swipeTo(e){var t;this.current=e,null==(t=this.getSwipe())||t.swipeTo(e)},handleBigButtonClick(e){this.ctx.event.emit("clickBigButton",e),this.onClose()},onSwipe(e){e>-1&&e<this.urls.length&&this.swipeTo(e)},formatSkuTree(){return(this.skuData.tree||[]||[]).map(e=>{var t,i=e.v;if(e.largeImageMode){var r=[],a=[];e.v.forEach((e,t)=>{(Math.floor(t/3)%2==0?r:a).push(e)}),i=[...r,...a],t=r.length}return Object(s.a)({},e,{v:i,topLength:t})})},filterImageListFromTree(){var e=this,t=this.formatSkuTree(),i=[],r=function(t){t.v&&t.v.forEach(r=>{var a=r.previewImgUrl||r.imgUrl;a&&i.push(Object(s.a)({},r,{imgUrl:r.defaultSkuImg?e.goodsBaseInfo.picture:a,ks:t.kS,kId:t.kId,price:e.getSkuPrice(r.id)}))})};for(var a of t)r(a);return i},getSkuPrice(e){var t=(this.skuData.list||[]).filter(t=>Number(t.s1)===e).map(e=>e.price);return Object(n.b)(t)},onImageScale(e){this.imageScale=(null==e?void 0:e.scale)||1}},ud:!0};t.default=r.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/Main.js");$gwx66_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_44 || [];
function gz$gwx66_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c97283'])
Z([[6],[[7],[3,'goodsPriceInfo']],[3,'price']])
Z([[2,'>'],[[6],[[7],[3,'buttons']],[3,'length']],[1,0]])
Z([3,'item'])
Z([[7],[3,'buttons']])
Z([3,'key'])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-33']],[[2,'==='],[[7],[3,'rmId']],[1,'b33-19']]])
Z([[6],[[7],[3,'item']],[3,'authTypeList']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'next',[[9],[[8],'en',[1,'handleBigButtonClick']],[[8],'args',[[4],[[5],[[6],[[7],[3,'item']],[3,'btn']]]]]]])
Z([[6],[[7],[3,'item']],[3,'btn']])
Z([[6],[[7],[3,'item']],[3,'kdtId']])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'btn']],[3,'needSkuPop']],[1,''],[[6],[[7],[3,'item']],[3,'scene']]])
Z(z[8])
Z([[2,'?:'],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'btn']],[3,'primary']]],[1,'c335d7 c4fc79'],[1,'c335d7']])
Z([[6],[[6],[[7],[3,'item']],[3,'btn']],[3,'disabled']])
Z([[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'btn']],[3,'share']],[1,'share'],[1,'']])
Z([[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'btn']],[3,'primary']]])
Z([1,true])
Z([3,'small'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_44=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_44_1()
var aPK=_n('view')
_rz(z,aPK,'class',0,e,s,gg)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,1,e,s,gg)){tQK.wxVkey=1
}
var eRK=_v()
_(aPK,eRK)
if(_oz(z,2,e,s,gg)){eRK.wxVkey=1
var bSK=_v()
_(eRK,bSK)
var oTK=function(oVK,xUK,fWK,gg){
var hYK=_v()
_(fWK,hYK)
if(_oz(z,6,oVK,xUK,gg)){hYK.wxVkey=1
var oZK=_mz(z,'a',['authTypeList',7,'bind:_init',1,'bind:next',2,'data-t',3,'dataset',4,'kdtId',5,'rmId',6,'scene',7],[],oVK,xUK,gg)
var c1K=_mz(z,'b',['bind:_init',15,'customClass',1,'disabled',2,'openType',3,'plain',4,'round',5,'size',6],[],oVK,xUK,gg)
_(oZK,c1K)
_(hYK,oZK)
}
hYK.wxXCkey=1
hYK.wxXCkey=3
return fWK
}
bSK.wxXCkey=4
_2z(z,4,oTK,e,s,gg,bSK,'item','index','key')
}
tQK.wxXCkey=1
eRK.wxXCkey=1
eRK.wxXCkey=3
_(r,aPK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.wxml'] = [$gwx66_XC_44, './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.wxml'] = $gwx66_XC_44( './packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.js";define("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("cxQJ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{cxQJ:function(t,e,n){n.r(e);var i=n("9ZMt"),r=n("Nvad"),u=n("gBZH"),a={name:"normal-cover",props:{goodsBaseInfo:Object,goodsPriceInfo:Object,finalBigButtons:Array,kdtId:Number},computed:{price(){return Object(r.b)(this.goodsPriceInfo.price)},buttons(){return this.finalBigButtons.map((t,e)=>({key:e+t.name,kdtId:this.kdtId,scene:this.authScene(t),dataset:t,authTypeList:this.authTypeList(t),btnText:this.btnText(t),btn:t}))}},methods:{handleBigButtonClick(t){this.$emit("big-buttons-click",t)},unNeedAuth(t){var e=[u.a.ADD_CART,u.a.NORMAL_BUY].includes(t.accountUnionScene);return"qq"===i.default.getEnv()&&e},authScene(t){return this.unNeedAuth(t)||t.isHaitaoForbiden?"":t.accountUnionScene},authTypeList(t){return this.unNeedAuth(t)?[]:t.isHaitaoForbiden?["mobile"]:[]},btnText(t){var e;return Array.isArray(t.main)&&(null==(e=t.main[0])?void 0:e.text)||""}},ud:!0};e.default=i.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-preview-image-block-local/rt/NormalCover.js");$gwx66_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_45 || [];
function gz$gwx66_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showRecommend']])
Z([[2,'?:'],[[7],[3,'hasRecommendGoods']],[1,'e2b84'],[1,'']])
Z([3,'js-nav-recommend'])
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([[2,'!'],[[7],[3,'showGroupon']]])
Z([[7],[3,'hasRecommendGoods']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-14']])
Z(z[4])
Z([[7],[3,'rmId']])
Z(z[7])
Z(z[4])
Z([3,'b7-31'])
Z([1,3])
Z([1,true])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'appConfig']],[3,'hideStroll']]],[[7],[3,'hasRecommendGoods']]])
Z(z[4])
Z([3,'_p'])
Z(z[14])
Z([[8],'tap',[[8],'en',[1,'goToPage']]])
Z([3,'normal'])
Z(z[4])
Z([[7],[3,'currentActivity']])
Z([[7],[3,'goodsBaseInfo']])
Z([[6],[[7],[3,'shopBaseInfo']],[3,'kdtId']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_45=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_45_1()
var l3K=_v()
_(r,l3K)
if(_oz(z,0,e,s,gg)){l3K.wxVkey=1
var a4K=_mz(z,'view',['class',1,'id',1,'style',2],[],e,s,gg)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,5,e,s,gg)){t5K.wxVkey=1
var e6K=_v()
_(t5K,e6K)
if(_oz(z,6,e,s,gg)){e6K.wxVkey=1
var x9K=_v()
_(e6K,x9K)
if(_oz(z,7,e,s,gg)){x9K.wxVkey=1
var o0K=_mz(z,'a',['bind:_init',8,'rmId',1],[],e,s,gg)
_(x9K,o0K)
}
x9K.wxXCkey=1
x9K.wxXCkey=3
}
var b7K=_v()
_(t5K,b7K)
if(_oz(z,10,e,s,gg)){b7K.wxVkey=1
var fAL=_mz(z,'b',['bind:_init',11,'rmId',1,'totalPageNum',2,'useLoadMore',3],[],e,s,gg)
_(b7K,fAL)
}
var o8K=_v()
_(t5K,o8K)
if(_oz(z,15,e,s,gg)){o8K.wxVkey=1
var cBL=_mz(z,'c',['bind:_init',16,'bind:tap',1,'block',2,'data-t',3,'size',4],[],e,s,gg)
_(o8K,cBL)
}
e6K.wxXCkey=1
e6K.wxXCkey=3
b7K.wxXCkey=1
b7K.wxXCkey=3
o8K.wxXCkey=1
o8K.wxXCkey=3
}
else{t5K.wxVkey=2
var hCL=_mz(z,'d',['bind:_init',21,'currentActivity',1,'goodsBaseInfo',2,'kdtId',3],[],e,s,gg)
_(t5K,hCL)
}
t5K.wxXCkey=1
t5K.wxXCkey=3
t5K.wxXCkey=3
_(l3K,a4K)
}
l3K.wxXCkey=1
l3K.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.wxml'] = [$gwx66_XC_45, './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.wxml'] = $gwx66_XC_45( './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.js";define("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("UYwx",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{UYwx:function(o,e,t){t.r(e);var s=t("YeA1"),i=t("Shdd"),n={name:"recommend-block",data:()=>({disableGoodsRecommend:!1,themeVars:"",multistore:{},shopBaseInfo:{},shopConfig:{},shopMetaInfo:{},goodsBaseInfo:{},goodsPriceInfo:{},currentActivity:{},isFastBuy:!1,appConfig:{},layoutConfig:{type:"two",layoutMargin:16,itemMargin:8},more:{url:"",text:"进店逛逛",title:"更多精选商品"},recommendGoods:[]}),computed:{hasRecommendGoods(){return this.recommendGoods.length>0},showRecommend(){return!this.disableGoodsRecommend&&!this.isFastBuy&&this.shopConfig.showRecommendGoods},showGroupon(){var o;return"groupOn"===(null==(o=this.currentActivity)?void 0:o.type)}},created(){Object(s.b)(this,["themeVars","multistore","shopBaseInfo","shopConfig","shopMetaInfo","goodsPriceInfo","disableGoodsRecommend","currentActivity"]),Object(s.b)(this,{goodsBaseInfo:()=>this.init()}),Object(s.b)(this,{openAppConfig:o=>{this.appConfig=o.appConfig||{}}}),Object(s.e)(this,{getNavItemTop:Object(i.b)(this,"#js-nav-recommend","recommendBlock")}),Object(s.d)(this,{loadSuccess:o=>{this.recommendGoods=[...this.recommendGoods,...o]}})},methods:{init(){Object.assign(this.ctx.data,{recommendTitle:"",bizName:"g~bottom",layoutConfig:{showRecommendTags:!0,imageFillStyle:1,showBuyButton:1},requestExtraParams:["note","coupon"],extraParams:{goodsIds:this.goodsBaseInfo.id}})},goToPage(){this.ctx.dmc.switchTab("Home",{kdt_id:this.shopBaseInfo.kdtId})}},ud:!0},d=t("9ZMt");e.default=d.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/rt/Widget.js");$gwx66_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_46 || [];
function gz$gwx66_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasRecommend']])
Z([3,'c1105f'])
Z([[7],[3,'layoutConfig']])
Z([3,'_tic'])
Z([3,'item'])
Z([[7],[3,'recommendGoods']])
Z([3,'alias'])
Z(z[2])
Z(z[3])
Z([[7],[3,'item']])
Z(z[3])
Z([3,'_p'])
Z([[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'c43c56'])
Z([[2,'!'],[[6],[[7],[3,'appConfig']],[3,'hideStroll']]])
Z(z[3])
Z(z[11])
Z([1,true])
Z([[8],'tap',[[8],'en',[1,'goToPage']]])
Z([3,'normal'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_46=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_46_1()
var cEL=_v()
_(r,cEL)
if(_oz(z,0,e,s,gg)){cEL.wxVkey=1
var oFL=_n('view')
_rz(z,oFL,'class',1,e,s,gg)
var aHL=_mz(z,'b',['_opt',2,'bind:_init',1],[],e,s,gg)
var tIL=_v()
_(aHL,tIL)
var eJL=function(oLL,bKL,xML,gg){
var fOL=_mz(z,'c',['_opt',7,'bind:_init',1],[],oLL,bKL,gg)
var cPL=_mz(z,'a',['_opt',9,'bind:_init',1,'bind:item-click',2,'data-t',3,'textClass',4],[],oLL,bKL,gg)
_(fOL,cPL)
_(xML,fOL)
return xML
}
tIL.wxXCkey=4
_2z(z,5,eJL,e,s,gg,tIL,'item','index','alias')
_(oFL,aHL)
var lGL=_v()
_(oFL,lGL)
if(_oz(z,14,e,s,gg)){lGL.wxVkey=1
var hQL=_mz(z,'d',['bind:_init',15,'bind:tap',1,'block',2,'data-t',3,'size',4],[],e,s,gg)
_(lGL,hQL)
}
lGL.wxXCkey=1
lGL.wxXCkey=3
_(cEL,oFL)
}
cEL.wxXCkey=1
cEL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.wxml'] = [$gwx66_XC_46, './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.wxml'] = $gwx66_XC_46( './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("DQ5p",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{DQ5p:function(e,t,o){o.r(t);var a=o("US/N"),i=o("iTEc"),s=o("YeA1"),d={name:"recommend-goods",props:{goodsBaseInfo:Object,currentActivity:Object,kdtId:Number},data:()=>({isFastBuy:!1,appConfig:{},layoutConfig:{type:"two",layoutMargin:16,itemMargin:8},more:{url:"",text:"进店逛逛",title:"更多精选商品"},page:1,hasBarBlock:!1,loading:!1,finished:!1,recommendGoods:[]}),computed:{hasRecommend(){return this.recommendGoods.length>0}},created(){this.getRecommendGoods()},methods:{getRecommendGoods(){return this.loading=!0,Object(a.default)({path:"/wscshop/goods-api/recommend-groupon-goods.json",data:{bizName:"goods_detail",goodsId:this.goodsBaseInfo.id,alias:this.goodsBaseInfo.alias,itemSize:10,pageSize:10},errorMsg:"获取拼团推荐商品错误",withCredentials:!0}).then(e=>{var t=Object(i.a)(e);this.getRecommendGoodsSuccess(t)}).catch(()=>{this.loading=!1})},getRecommendGoodsSuccess(e){this.recommendGoods=[...this.recommendGoods,...e],this.page=++this.page,this.loading=!1,this.finished=0===e.length},handleItemClick(e){var t,{alias:o,bannerId:a,loggerParams:i}=e;null==(t=Object(s.a)())||t.dmc.navigate("GoodsDetail",{alias:o,banner_id:a,alg:i.alg})},goToPage(){var e,{activityType:t}=this.currentActivity.activityInfo;null==(e=Object(s.a)())||e.dmc.navigate("GrouponList",{kdtId:this.kdtId,activityType:t})}},ud:!0},n=o("9ZMt");t.default=n.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/ump/components/groupon-recommend/index.js");$gwx66_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_47 || [];
function gz$gwx66_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_47=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_47_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.wxml'] = [$gwx66_XC_47, './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.wxml'] = $gwx66_XC_47( './packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.js";define("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("6qZT",Object.assign({},require("~/v.js").modules,{"6qZT":function(e,r,t){t.r(r);var u=t("9ZMt");r.default=u.default.component({name:"recommend-title",ud:!0})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-recommend-block-local/widgets/recommend-title/rt/index.js");$gwx66_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_48 || [];
function gz$gwx66_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'swipeDataList']],[3,'length']],[[6],[[7],[3,'shopConfig']],[3,'openRecommendForYou']]])
Z([3,'c1e04d'])
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'c24e96'])
Z([[8],'tap',[[8],'en',[1,'jumpLink']]])
Z([1,true])
Z([3,'为你推荐'])
Z([3,'dac61'])
Z([3,'查看全部'])
Z([3,'c81c7c'])
Z(z[5])
Z(z[3])
Z(z[4])
Z(z[5])
Z([3,'0'])
Z([[8],'change',[[8],'en',[1,'handleSwipeChange']]])
Z([3,'1'])
Z([3,'500'])
Z([3,'#000000'])
Z([3,'rgba(0, 0, 0, .3)'])
Z(z[5])
Z(z[17])
Z([a,[3,'height:'],[[7],[3,'swipeHeight']]])
Z([3,'index'])
Z([3,'pageList'])
Z([[7],[3,'swipeDataList']])
Z(z[26])
Z(z[3])
Z([3,'recommend-swipe'])
Z([[7],[3,'layoutConfig']])
Z(z[3])
Z([3,'item'])
Z([[7],[3,'pageList']])
Z([3,'alias'])
Z(z[32])
Z(z[3])
Z([[7],[3,'item']])
Z(z[3])
Z(z[4])
Z([[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'c43c56'])
Z([[2,'>'],[[6],[[7],[3,'swipeDataList']],[3,'length']],[1,1]])
Z(z[4])
Z([3,'c3e301'])
Z([[8],'tap',[[9],[[8],'en',[1,'recommendClick']],[[8],'args',[[4],[[5],[[7],[3,'top']]]]]]])
Z([[2,'!'],[[2,'!'],[[2,'!'],[[7],[3,'flag']]]]])
Z([[7],[3,'toastDistance']])
Z([3,'c3ea79'])
Z(z[3])
Z([3,'c9b56c'])
Z(z[3])
Z([3,'width: 9px; height: 10px; position: absolute; top: 8px; right: -8px'])
Z([3,'https://img01.yzcdn.cn/public_files/0a6ff5af092a8a711b6a6eb9845f8dc7.png!small.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_48=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_48_1()
var oTL=_v()
_(r,oTL)
if(_oz(z,0,e,s,gg)){oTL.wxVkey=1
var lUL=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tWL=_mz(z,'a',['bind:_init',3,'bind:tap',1,'border',2,'class',3,'data-t',4,'isLink',5,'title',6,'titleClass',7,'value',8,'valueClass',9],[],e,s,gg)
_(lUL,tWL)
var eXL=_mz(z,'swiper',['autoplay',13,'bind:_init',1,'bind:change',2,'circular',3,'current',4,'data-t',5,'displayMultipleItems',6,'duration',7,'indicatorActiveColor',8,'indicatorColor',9,'indicatorDots',10,'interval',11,'style',12],[],e,s,gg)
var bYL=_v()
_(eXL,bYL)
var oZL=function(o2L,x1L,f3L,gg){
var h5L=_mz(z,'swiper-item',['bind:_init',30,'itemId',1],[],o2L,x1L,gg)
var o6L=_mz(z,'d',['_opt',32,'bind:_init',1],[],o2L,x1L,gg)
var c7L=_v()
_(o6L,c7L)
var o8L=function(a0L,l9L,tAM,gg){
var bCM=_mz(z,'e',['_opt',37,'bind:_init',1],[],a0L,l9L,gg)
var oDM=_mz(z,'c',['_opt',39,'bind:_init',1,'bind:item-click',2,'data-t',3,'textClass',4],[],a0L,l9L,gg)
_(bCM,oDM)
_(tAM,bCM)
return tAM
}
c7L.wxXCkey=4
_2z(z,35,o8L,o2L,x1L,gg,c7L,'item','index','alias')
_(h5L,o6L)
_(f3L,h5L)
return f3L
}
bYL.wxXCkey=4
_2z(z,28,oZL,e,s,gg,bYL,'pageList','index','index')
_(lUL,eXL)
var aVL=_v()
_(lUL,aVL)
if(_oz(z,44,e,s,gg)){aVL.wxVkey=1
}
var xEM=_mz(z,'view',['bind:tap',45,'class',1,'data-t',2,'hidden',3,'style',4],[],e,s,gg)
var oFM=_n('view')
_rz(z,oFM,'class',50,e,s,gg)
var fGM=_mz(z,'p',['bind:_init',51,'class',1],[],e,s,gg)
_(oFM,fGM)
var cHM=_mz(z,'b',['bind:_init',53,'customStyle',1,'name',2],[],e,s,gg)
_(oFM,cHM)
_(xEM,oFM)
_(lUL,xEM)
aVL.wxXCkey=1
_(oTL,lUL)
}
oTL.wxXCkey=1
oTL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.wxml'] = [$gwx66_XC_48, './packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.wxml'] = $gwx66_XC_48( './packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.js";define("packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("r3/3",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"r3/3":function(e,t,i){i.r(t);var o=i("Fcif"),s=i("9ZMt"),n=i("YeA1"),a=i("US/N"),r=i("OK7I"),l=i.n(r),d=i("V4HK"),c=i("fChk"),h=i("ONqW"),g=i("Ix7h"),m=i("Tewj"),p={},u={name:"recommend-plugin-block",data:()=>({themeVars:"",multistore:{},shopConfig:{},shopBaseInfo:{},goodsBaseInfo:{},goodsPriceInfo:{},current:0,swipeDataList:[],layoutConfig:{type:"three",layoutMargin:16,itemMargin:8},pageRandomNumber:l()(8),currentActivity:{},slide:0,flag:!1,time:null,element:null,oneTimeStatus:!0,top:0,scrollTop:0,onScrollFn:()=>{}}),computed:{swipeHeight(){return this.swipeDataList[0]?"calc(((100vw - 32px) / 3 + 110px) * "+Math.ceil(this.swipeDataList[0].length/3)+")":"initial"},showOriginPrice(){var{origin:e}=this.goodsBaseInfo,{price:t,oldPrice:i}=this.goodsPriceInfo;if(i&&i!==t)return{label:"价格",price:"￥"+i};var o=e||"";return /^\s*\d+(\.\d{1,2})?\s*$/.test(o)?{label:"价格",price:"￥"+o.trim()}:{label:"",price:o}},enableGetRecommends(){return this.shopConfig.openRecommendForYou&&this.shopBaseInfo.kdtId&&this.goodsBaseInfo.id},toastDistance:()=>"\n          bottom: "+("weapp"===s.default.getEnv()?100:60)+"px;\n        "},watch:{enableGetRecommends(e){e&&this.fetchList()},currentActivity(e){3===e.buttonType&&this.shareHurriedPoints(e.buttonType)}},created(){Object(n.b)(this,["themeVars","multistore","shopBaseInfo","shopConfig","goodsBaseInfo","goodsPriceInfo","currentActivity"])},mounted(){setTimeout(()=>{this.slide<=2&&this.getRecommendTop("init")},8e3),this.onScrollFn=Object(g.a)(this.handleScroll,200),m.default.on("onPageScroll",this.onScrollFn,this)},destroyed(){clearTimeout(this.time),m.default.off("onPageScroll",this.onScrollFn)},methods:{fetchList(){Object(a.default)({path:"/wscgoods/postRecommendResult.json",data:{pageSize:24,pageNum:1,storeId:this.multistore.id,kdtId:this.shopBaseInfo.kdtId,goodsIds:[this.goodsBaseInfo.id],scene:"wsc~g~associate"},method:"POST",withCredentials:!0}).then(e=>{var{list:t=[]}=e||{},i=Object(d.a)(t),s=[],n=[],a=i.length;a<6&&(i=i.splice(0,3)),a%6&&a>6&&(i=i.splice(0,a-a%6));for(var r=0;r<i.length;r++)n.push(Object(o.a)({goodsIndex:r},i[r])),(r+1)%6==0&&(s.push(n),n=[]);n.length>0&&s.push(n),this.swipeDataList=s,this.$nextTick(()=>{this.swipeLogger(0)})})},swipeLogger(e){if(void 0===e&&(e=0),this.swipeDataList[e]&&!p[e]){p[e]=!0;var t=[];this.swipeDataList[e].forEach(e=>{var i=this.getBannerId(e.goodsIndex+1),{algs:o}=e,s={item_id:e.id,goods_id:e.id,item_type:e.item_type||"goods",banner_id:i,alg:o,recommend_name:"为你推荐",component:"goods_asso",component_id:"goods"+e.goodsIndex};t.push(s)}),this.ctx.logger.log({et:"view",ei:"view",en:"商品曝光",params:{view_objs:t}})}},getBannerId(e){return this.ctx.logger.getPageSpm()+"~goods_asso~"+e+"~"+this.pageRandomNumber},handleItemClick(e){var t=this.getBannerId(e.goodsIndex+1),{algs:i,goodsIndex:o,id:s,alias:n,imageUrl:a,title:r="",width:l,height:d,menberPrice:c=0}=e;this.ctx.logger.log({et:"click",ei:"open_goods",en:"打开商品详情",params:{alg:i,banner_id:t,goods_id:s,item_id:s,item_type:"goods",recommend_name:"为你推荐",component:"goods_asso",component_id:"goods"+o,goods_name:r,menberPrice:c}}),this.ctx.dmc.navigate("GoodsDetail",{alias:n,alg:i,banner_id:t},{bizParams:{pageType:"GoodsDetail",alias:n,image:{url:a,width:l,height:d},title:r}})},jumpLink(){this.ctx.dmc.navigate("GoodsRecommendList",{kdtId:this.shopBaseInfo.kdtId,goodsId:this.goodsBaseInfo.id,alias:this.goodsBaseInfo.alias,title:this.goodsBaseInfo.title,offlineId:this.multistore.id,picture:this.goodsBaseInfo.pictures&&this.goodsBaseInfo.pictures[0].url,price:this.goodsPriceInfo.price,originPrice:this.showOriginPrice.price,originLable:this.showOriginPrice.label})},handleSwipeChange(e){var{current:t}=e.detail;this.current=t,this.swipeLogger(t)},shareHurriedPoints(e){3===e&&Object(h.a)().log({et:"view",ei:"enterpage_groupon",en:"多人拼团分享页曝光"})},handleScroll(e){var{scrollTop:t}=e;this.scrollTop=t,this.slide+=1,clearTimeout(this.time),this.flag=!1,this.oneTimeStatus&&(this.time=setTimeout(()=>{this.slide>2&&this.getRecommendTop("scroll")},8e3))},recommendClick(e){Object(c.a)({scrollTop:e,duration:0}),Object(h.a)().log({et:"click",ei:"click_toast",en:"防丢失toast点击"})},isShow(){var e,t;this.oneTimeStatus&&this.element&&3===(null==(e=this.ctx.data)||null==(t=e.currentActivity)?void 0:t.buttonType)&&this.showToast()},getRecommendTop(e){return this.createSelectorQuery().select(".recommend-plugin-block").boundingClientRect().exec(t=>{var i=t[0]?t[0].top:0;this.element=!!t[0],this.top=i,"scroll"===e&&(this.top=this.scrollTop+this.top,this.isShow()),"init"===e&&this.isShow()})},showToast(){this.flag=!0,this.oneTimeStatus=!1,Object(h.a)().log({et:"view",ei:"enterpage_toast",en:"防丢失toast曝光"})}},ud:!0};t.default=s.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-recommend-plugin-block-local/rt/Widget.js");$gwx66_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_49 || [];
function gz$gwx66_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showShopEvaluation']])
Z([3,'evaluation-entry'])
Z([[7],[3,'componentLogger']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'shop'])
Z([[8],'tap',[[9],[[8],'en',[1,'goShopEvaluation']],[[8],'args',[[4],[[5],[1,null]]]]]])
Z([1,true])
Z([3,'该商品所属店铺评价'])
Z([3,'evaluation-entry__header-left'])
Z([3,'查看全部'])
Z([3,'evaluation-entry__header-right'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-47']])
Z(z[3])
Z(z[4])
Z([3,'evaluation-entry__tags'])
Z([3,'tags'])
Z([[8],'tap',[[8],'en',[1,'goShopEvaluation']]])
Z(z[8])
Z([[7],[3,'tags']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_49=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_49_1()
var oJM=_v()
_(r,oJM)
if(_oz(z,0,e,s,gg)){oJM.wxVkey=1
var cKM=_mz(z,'view',['class',1,'data-viewlog',1],[],e,s,gg)
var lMM=_mz(z,'b',['bind:_init',3,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'title',6,'titleClass',7,'value',8,'valueClass',9],[],e,s,gg)
_(cKM,lMM)
var oLM=_v()
_(cKM,oLM)
if(_oz(z,13,e,s,gg)){oLM.wxVkey=1
var aNM=_mz(z,'a',['bind:_init',14,'bind:tap',1,'customTagsClass',2,'data-ref',3,'data-t',4,'showCount',5,'tags',6],[],e,s,gg)
_(oLM,aNM)
}
oLM.wxXCkey=1
oLM.wxXCkey=3
_(oJM,cKM)
}
oJM.wxXCkey=1
oJM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.wxml'] = [$gwx66_XC_49, './packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.wxml'] = $gwx66_XC_49( './packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.js";define("packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("gU4q",Object.assign({},require("~/v.js").modules,{OQwS:function(e,t,n){n.d(t,"a",function(){return l});n("hisu"),n("yBJb");var o=n("ONqW");var a=function(){},i=function(e){for(var t=0;t<e.length;t++){var n;if(n=e[t].dataset.viewlog)try{Object(o.a)().log(JSON.parse(n))}catch(e){}}},r=function(e){return Array.isArray(e)||(e=[e]),e.filter(function(e){return e.intersectionRatio>0})},s=function(e){return function(t){t=r(t),e(t)}},c=function(e){var t=[];return function(n){n=(n=r(n)).filter(function(e){var n;return!(n=e.dataset.viewlog)||!t.includes(n)&&(t.push(n),!0)}),e(n)}},u=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return t.cache?c(function(t){i(t),e(t)}):s(function(t){i(t),e(t)})},h={thresholds:[0],observeAll:!0,cache:!0},l=function(e,t){var n;t=Object.assign({},h,t);var o=(n=e.createIntersectionObserver(t)).observe;return n.observe=function(e){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:a;return o.call(n,e,u(i,{cache:t.cache}))},n}},gU4q:function(e,t,n){n.r(t);var o=n("Fcif"),a=n("YeA1"),i=n("US/N"),r=n("KDJo"),s=n("OQwS"),c={data:()=>({kdtId:"",goodsBaseInfo:null,shopMetaInfo:null,hasShopEvaluation:!1,tags:[],observer:null,componentObserver:null,isEnterView:!1,tagCount:0}),computed:{showShopEvaluation(){return this.hasShopEvaluation},goodsId(){var e;return null==(e=this.goodsBaseInfo)?void 0:e.id},componentLogger(){return JSON.stringify({et:"view",ei:"shop_evaluation_component_view",en:"店铺评价组件曝光",params:{goods_id:this.goodsId,component:"shop_evaluation_component",g_evaluation_content_tag_number:this.tags.length,Shop_evaluation_number:this.tagCount}})},needTagsLogger(){return this.isEnterView&&this.tags.length>0}},watch:{showShopEvaluation(e){e&&this.$nextTick(()=>{this.sendComponentViewLogger()})},needTagsLogger(e){e&&this.$nextTick(()=>{this.sendTagViewLogger()})}},created(){Object(a.b)(this,["kdtId","goodsBaseInfo"]),Object(a.b)(this,{shopMetaInfo:e=>{Object(r.c)(e)&&this.fetchTags()}})},destroyed(){var e,t;null==(e=this.observer)||e.disconnect(),null==(t=this.componentObserver)||t.disconnect()},methods:{fetchTags(){Object(i.requestUseCdn)({path:"/wscgoods/shop-evaluation/content-tag.json"}).then(e=>{var{hasShopEvaluation:t={},tagSummaryModels:n={},count:a=0}=e||{};this.hasShopEvaluation=t,this.tagCount=a,this.tags=(n||[]).map(e=>Object(o.a)({},e,{viewLog:JSON.stringify({et:"view",ei:"g_evaluation_content_tag_view",en:"商详页评价标签曝光",params:{tag_name:e.tagName,component:"shop_evaluation_component"}})}))})},sendTagViewLogger(){this.observer=Object(s.a)(this).relativeTo(".evaluation-entry >>> .review-tags"),this.observer.observe(".evaluation-entry >>> .review-detail-tag")},sendComponentViewLogger(){this.componentObserver||(this.componentObserver=Object(s.a)(this).relativeToViewport(),this.componentObserver.observe(".evaluation-entry",e=>{e.length&&(this.isEnterView=!0)}))},goShopEvaluation(e){this.ctx.logger.log({et:"click",ei:"shop_evaluation_component_click",en:"店铺评价组件点击",params:{click_area:(null==e?void 0:e.tagName)||"全部",goods_id:this.goodsId,component:"shop_evaluation_component"}},()=>{var t={kdtId:this.kdtId};e&&(t.tagCode=e.tagCode),Object(a.a)().dmc.navigate("ShopEvaluationList",t)})}},ud:!0},u=n("9ZMt");t.default=u.default.component(c)},hisu:function(e,t,n){function o(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}n.d(t,"a",function(){return o})},yBJb:function(e,t,n){n.d(t,"a",function(){return i});var o=n("z6zH");function a(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Object(o.a)(a.key),a)}}function i(e,t,n){return t&&a(e.prototype,t),n&&a(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-shop-evaluation-entry-local/rt/Main.js");$gwx66_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_50 || [];
function gz$gwx66_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'cad47'])
Z([[8],'tap',[[8],'en',[1,'handleItemClick']]])
Z([3,'_tic'])
Z([[6],[[7],[3,'note']],[3,'noteType']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_50=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_50_1()
var ePM=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var bQM=_mz(z,'a',['bind:_init',3,'noteType',1],[],e,s,gg)
_(ePM,bQM)
_(r,ePM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.wxml'] = [$gwx66_XC_50, './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.wxml'] = $gwx66_XC_50( './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.js";define("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("lGtU",Object.assign({},require("~/v.js").modules,{lGtU:function(e,t,r){r.r(t);var i={name:"note-item-body",props:{note:Object},methods:{handleItemClick(){this.$emit("handle-click")}},ud:!0},n=r("9ZMt");t.default=n.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemBody.js");$gwx66_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_51 || [];
function gz$gwx66_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'ef78f'])
Z([[8],'tap',[[8],'en',[1,'handleItemClick']]])
Z([3,'_tic'])
Z([[6],[[7],[3,'note']],[3,'noteType']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_51=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_51_1()
var xSM=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var oTM=_mz(z,'a',['bind:_init',3,'noteType',1],[],e,s,gg)
_(xSM,oTM)
_(r,xSM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.wxml'] = [$gwx66_XC_51, './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.wxml'] = $gwx66_XC_51( './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.js";define("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("eh10",Object.assign({},require("~/v.js").modules,{eh10:function(e,t,r){r.r(t);var i={name:"note-item-head",props:{note:Object},methods:{handleItemClick(){this.$emit("handle-click")}},ud:!0},n=r("9ZMt");t.default=n.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemHead.js");$gwx66_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_52 || [];
function gz$gwx66_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_52=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_52_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.wxml'] = [$gwx66_XC_52, './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.wxml'] = $gwx66_XC_52( './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.js";define("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("uDyl",Object.assign({},require("~/v.js").modules,{uDyl:function(e,r,t){t.r(r);var n={up_new:"上新",shop_keeper:"掌柜说",shop_circle:"店铺圈",single_prod_intro:"单品介绍"},o={name:"note-item-tag",props:{noteType:String},computed:{tag(){return n[this.noteType]}},ud:!0},u=t("9ZMt");r.default=u.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteItemTag.js");$gwx66_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_53 || [];
function gz$gwx66_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'note'])
Z([[7],[3,'noteList']])
Z([3,'noteId'])
Z([3,'_tic'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z(z[4])
Z([3,'_p'])
Z([3,'c03d8'])
Z([[8],'handleClick',[[9],[[8],'en',[1,'onItemClick']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]])
Z([[7],[3,'note']])
Z(z[4])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_53=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_53_1()
var hWM=_v()
_(r,hWM)
var oXM=function(oZM,cYM,l1M,gg){
var t3M=_v()
_(l1M,t3M)
if(_oz(z,5,oZM,cYM,gg)){t3M.wxVkey=1
var e4M=_mz(z,'a',['bind:_init',6,'bind:handle-click',1,'class',2,'data-t',3,'note',4],[],oZM,cYM,gg)
_(t3M,e4M)
}
else{t3M.wxVkey=2
var b5M=_mz(z,'b',['bind:_init',11,'bind:handle-click',1,'class',2,'data-t',3,'note',4],[],oZM,cYM,gg)
_(t3M,b5M)
}
t3M.wxXCkey=1
t3M.wxXCkey=3
t3M.wxXCkey=3
return l1M
}
hWM.wxXCkey=4
_2z(z,2,oXM,e,s,gg,hWM,'note','index','noteId')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.wxml'] = [$gwx66_XC_53, './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.wxml'] = $gwx66_XC_53( './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.js";define("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("LIhH",Object.assign({},require("~/v.js").modules,{LIhH:function(e,t,o){o.r(t);var r=o("YeA1"),i=o("OK7I"),n=o.n(i),s=o("ONqW"),a="view",d="click";function c(e,t){return"g."+e+"~contentguide~"+(t+1)+"~"+n()(8)}var g={name:"note-list",props:{noteList:{default:[]},goodsId:{default:0}},mounted(){this.noteList.forEach((e,t)=>{this.reportView(t)})},methods:{onItemClick(e){this.reportClick(e);var t=this.noteList[e];t.noteAlias&&Object(r.a)().dmc.navigate("ShopnoteDetail",{sourceFrom:"goods",banner_id:c(this.goodsId,e),noteAlias:t.noteAlias})},reportView(e){this.reportLogger({type:a,name:"组件曝光",index:e})},reportClick(e){this.reportLogger({type:d,name:"组件点击",index:e})},reportLogger(e,t,o){Object(s.a)().log({et:e,ei:e,en:t,params:{banner_id:c(this.goodsId,o),component:"contentguide"}})}},ud:!0},u=o("9ZMt");t.default=u.default.component(g)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/components/NoteList.js");$gwx66_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_54 || [];
function gz$gwx66_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showShopNote']])
Z([3,'c15a5d'])
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([1,false])
Z([3,'c8bb95'])
Z(z[3])
Z([[7],[3,'goodsId']])
Z([[7],[3,'noteList']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_54=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_54_1()
var x7M=_v()
_(r,x7M)
if(_oz(z,0,e,s,gg)){x7M.wxVkey=1
var o8M=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var f9M=_mz(z,'a',['bind:_init',3,'border',1,'customClass',2],[],e,s,gg)
_(o8M,f9M)
var c0M=_mz(z,'b',['bind:_init',6,'goodsId',1,'noteList',2],[],e,s,gg)
_(o8M,c0M)
_(x7M,o8M)
}
x7M.wxXCkey=1
x7M.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.wxml'] = [$gwx66_XC_54, './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.wxml'] = $gwx66_XC_54( './packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.js";define("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("wU6g",Object.assign({},require("~/v.js").modules,{wU6g:function(e,t,o){o.r(t);var s=o("YeA1"),r={data:()=>({goodsExtendInfo:{},goodsBaseInfo:{},themeCSS:"",pageStyleCSS:""}),computed:{themeVars(){return this.themeCSS+this.pageStyleCSS},noteList(){var e=this.goodsExtendInfo.SHOP_NOTE;return e?e.list:[]},goodsId(){return this.goodsBaseInfo.id},showShopNote(){var{noteList:e}=this;return e.length>0},shopNoteBlockTitle(){var{noteList:e}=this;return(e[0]||{}).globalTitle||"店铺笔记"}},created(){Object(s.b)(this,["goodsExtendInfo","goodsBaseInfo","themeCSS","pageStyleCSS"])},ud:!0},n=o("9ZMt");t.default=n.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-shop-note-block-local/rt/Main.js");$gwx66_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_55 || [];
function gz$gwx66_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'storeInfo']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'c40cd1'])
Z([[8],'tap',[[8],'en',[1,'goStoreList']]])
Z([1,true])
Z([3,'门店'])
Z([3,'c557c1'])
Z([3,'40px'])
Z([3,'c4210b'])
Z([[2,'&&'],[[7],[3,'physicalStores']],[[2,'>'],[[6],[[7],[3,'physicalStores']],[3,'shopCount']],[1,1]]])
Z([[7],[3,'distance']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_55=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_55_1()
var oBN=_v()
_(r,oBN)
if(_oz(z,0,e,s,gg)){oBN.wxVkey=1
var cCN=_mz(z,'a',['bind:_init',1,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5,'title',6,'titleClass',7,'titleWidth',8],[],e,s,gg)
var oDN=_n('view')
_rz(z,oDN,'class',10,e,s,gg)
var lEN=_v()
_(oDN,lEN)
if(_oz(z,11,e,s,gg)){lEN.wxVkey=1
}
var aFN=_v()
_(oDN,aFN)
if(_oz(z,12,e,s,gg)){aFN.wxVkey=1
}
lEN.wxXCkey=1
aFN.wxXCkey=1
_(cCN,oDN)
_(oBN,cCN)
}
oBN.wxXCkey=1
oBN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.wxml'] = [$gwx66_XC_55, './packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.wxml'] = $gwx66_XC_55( './packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.js";define("packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("uCSp",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{uCSp:function(e,t,s){s.r(t);var r=s("noo5"),i=s("ONqW"),o=s("YeA1"),a={data:()=>({physicalStores:{},themeCSS:"",pageStyleCSS:""}),computed:{themeVars(){return this.themeCSS+this.pageStyleCSS},storeInfo(){var e;return(null==(e=this.physicalStores)?void 0:e.shopCount)>0?(Object(i.a)().log({et:"view",ei:"view_physical_store",en:"门店信息曝光"}),this.physicalStores.physicalStoreBasicInfoModels[0]):null},distance(){if(this.storeInfo){var{distance:e}=this.storeInfo;return e?Object(r.formatDistance)(1e3*+e):""}return""}},created(){Object(o.b)(this,["physicalStores","pageStyleCSS","themeCSS"])},methods:{goStoreList(){Object(i.a)().log({et:"click",ei:"click_physical_store",en:"点击门店信息"}),this.ctx.dmc.navigate("PhysicalStore")}},ud:!0},c=s("9ZMt");t.default=c.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-shop-physical-block-local/rt/Main.js");$gwx66_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_56 || [];
function gz$gwx66_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'shopRest']],[[7],[3,'inited']]])
Z([[7],[3,'shopRestDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_56=true;
var x=['./packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_56_1()
var eHN=_v()
_(r,eHN)
if(_oz(z,0,e,s,gg)){eHN.wxVkey=1
var bIN=_v()
_(eHN,bIN)
if(_oz(z,1,e,s,gg)){bIN.wxVkey=1
}
bIN.wxXCkey=1
}
eHN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.wxml'] = [$gwx66_XC_56, './packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.wxml'] = $gwx66_XC_56( './packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.js";define("packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/+pc",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"/+pc":function(t,s,e){e.r(s);var h=e("aOlM"),i=e("L9n3"),d={data:()=>({kdtId:0,offlineId:0,shopRest:!1,shopRestDesc:"",inited:!1,unWatchKdtId:null,unWatchOfflineId:null}),watch:{inited(){this.offlineId&&(this.shopRest=!1)}},created(){this.getShopRestData=Object(h.a)(()=>{Object(i.a)(this.kdtId,this.offlineId).then(t=>{var{shopRest:s,shopRestDesc:e}=t;this.shopRest=s,this.shopRestDesc=e})},800),this.unWatchKdtId=this.ctx.watch("kdtId",t=>{var s=this.kdtId;this.kdtId=t,t&&s!==t&&this.getShopRestData()}),this.unWatchOfflineId=this.ctx.watch("offlineId",t=>{this.offlineId=t,this.inited=!0,t&&this.getShopRestData()})},destroyed(){this.unWatchKdtId(),this.unWatchOfflineId()},ud:!0},a=e("9ZMt");s.default=a.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.js'});require("packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main.js");$gwx66_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_57 || [];
function gz$gwx66_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showTopBar']],[[2,'!'],[[7],[3,'needHideTopBar']]]])
Z([[7],[3,'shopTopBarClass']])
Z([[7],[3,'isHideStore']])
Z([[7],[3,'topBarClass']])
Z([[7],[3,'topBarStyle']])
Z([[2,'&&'],[[7],[3,'isWeb']],[[7],[3,'showBack']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'c44cff'])
Z([[8],'tap',[[8],'en',[1,'handleBack']]])
Z([3,'arrow-left'])
Z([[7],[3,'logo']])
Z([[7],[3,'showSwitchBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_57=true;
var x=['./packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_57_1()
var xKN=_v()
_(r,xKN)
if(_oz(z,0,e,s,gg)){xKN.wxVkey=1
var oLN=_n('view')
_rz(z,oLN,'class',1,e,s,gg)
var fMN=_v()
_(oLN,fMN)
if(_oz(z,2,e,s,gg)){fMN.wxVkey=1
}
else{fMN.wxVkey=2
var cNN=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var hON=_v()
_(cNN,hON)
if(_oz(z,5,e,s,gg)){hON.wxVkey=1
var oRN=_mz(z,'a',['bind:_init',6,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(hON,oRN)
}
var oPN=_v()
_(cNN,oPN)
if(_oz(z,11,e,s,gg)){oPN.wxVkey=1
}
var cQN=_v()
_(cNN,cQN)
if(_oz(z,12,e,s,gg)){cQN.wxVkey=1
}
hON.wxXCkey=1
hON.wxXCkey=3
oPN.wxXCkey=1
cQN.wxXCkey=1
_(fMN,cNN)
}
fMN.wxXCkey=1
fMN.wxXCkey=3
_(xKN,oLN)
}
xKN.wxXCkey=1
xKN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.wxml'] = [$gwx66_XC_57, './packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.wxml'] = $gwx66_XC_57( './packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.js";define("packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("YzPz",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{YzPz:function(t,e,s){s.r(e);var o=s("Fcif"),i=s("9ZMt"),h=s("Tewj"),a=s("2wjL"),d=s("zMoS"),r=s("tuFO"),c=s.n(r),n=s("mQXz"),l=s.n(n),p=s("Sh92"),u=s("YeA1"),m=s("OK7I"),w=s.n(m),I=s("kAlr"),f="shopName",g={name:"ShopTopBar",data:()=>({showTopBar:!1,showSwitchBtn:!1,isHideStore:!1,logo:"",customName:"",address:"",kdtId:0,offlineId:0,rootKdtId:"",shopInfo:{},followText:"",isWeb:"web"===i.default.getEnv(),needHideTopBar:!1,unwatchKdtId:null,unwatchofflineId:null,unwatchShop:null,unwatchRootKdtId:null,hideShopTopBarBackIcon:!1,isImmersive:!1,topBarTop:0}),computed:{topBarStyle(){return this.isImmersive?"top: "+this.topBarTop+"px;":""},topBarClass(){return this.isImmersive?"top-bar immersive":"top-bar"},showBack(){},shopTopBarClass(){return{"shop-top-bar":!0,"shop-top-bar--web":this.isWeb}},recordsHref(){var{kdtId:t,shopInfo:e}=this;return 1===e.shopType?c()("/trade/record/index?source=weixin11&kdt_id="+t,"wap",t):c()("/showcase/usercenter?kdt_id="+t,"wap",t)}},created(){this.cachedUserLocation=null,Object(u.b)(this,["showTopBar","needHideTopBar"]),this.unwatchKdtId=this.ctx.watch("kdtId",t=>{var e=this.kdtId;this.kdtId=t,t&&e!==t&&this.updateShowTopBar()}),this.unwatchofflineId=this.ctx.watch("offlineId",t=>{this.offlineId=t,t&&this.updateShowTopBar()}),this.unwatchShop=this.ctx.watch("shop",t=>this.shopInfo=t),this.unwatchRootKdtId=this.ctx.watch("rootKdtId",t=>this.rootKdtId=t),this.fetchFolloText(),h.default.on("onSetImmersive",this.setImmersiveData,this),h.default.trigger("onSetImmersiveReady",!0)},destroyed(){this.unwatchKdtId(),this.unwatchofflineId(),this.unwatchShop(),this.unwatchRootKdtId(),h.default.off("onSetImmersive",this.setImmersiveData,this)},methods:{fetchFolloText(){this.isWeb&&this.ctx.lambdas.getPlatform().then(t=>{if("weixin"===t){var e=Object(d.a)(window._global||{},"mp_account.weixin_account");this.followText=e?"关注":"收藏"}})},updateShowTopBar(){var{kdtId:t,offlineId:e}=this,s=this.$getPageQuery();Object(I.a)(this.kdtId,this.offlineId).then(o=>{t===this.kdtId&&e===this.offlineId&&(this.showTopBar=o.showTopBar,this.ctx.data.showTopBar=o.showTopBar,this.showSwitchBtn=o.showSwitchBtn,this.logo=o.logo,this.address=o.address||"定位失败，请重试",this.isHideStore=o.isHideStore,(o.nameMode||f)===f?this.customName=o.shopName:this.cachedUserLocation?this.customName=this.cachedUserLocation:p.d.getLocation().then(t=>{var{address:e}=t;e.length>16&&(e=e.slice(0,5)+"..."+e.slice(-10)),this.cachedUserLocation=e,this.customName=e}).catch(()=>{this.customName=o.shopName}),this.isWeb&&Object(d.a)(window._global||{},"offlineData.show")&&"1"===Object(d.a)(s,"hq_preview")&&(this.showSwitchBtn=!0))})},onChange(){var t=this.$getPageQuery(),e=this.$getPageRoute(),{kdtId:s}=this;if(this.offlineId)this.handleAddressClick();else{var i=t.umpType||t.ump_type||"",h=t.umpAlias||t.ump_alias||"",d=t.hqKdtId||t.hq_kdt_id||this.rootKdtId||"",r=l()(t||{},"hq_preview"),n=this.isWeb?{ump_type:i,ump_alias:h,hq_kdt_id:d,redirect_url:encodeURIComponent(c()(a.a.add(""+e,r),"h5",s))}:{umpType:i,umpAlias:h,hqKdtId:d,redirectUrl:encodeURIComponent(a.a.add("/"+e,r))};this.ctx.process.invoke("enterShopSelect",Object(o.a)({},n))}},handleAddressClick(){this.ctx.process.invoke("switchMultiStore")},handleSearch(){var t=w()(8),e=this.ctx.logger.getPageSpm()+"~top_bar~0~"+t;this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"search_goods",en:"搜索商品",params:{has_hot_search_keys:0,banner_id:e,s_type:"top_bar"},si:this.kdtId}),this.ctx.dmc.navigate("SearchPage",{banner_id:e})},handleBack(){},handleClickFollowText(){this.ctx.event.emit("fullguide:show",{viewType:"关注"===this.followText?"follow":"fav"})},setImmersiveData(t){var{navHeight:e,status:s}=t;this.isImmersive=s,this.topBarTop=e}},ud:!0};e.default=i.default.component(g)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.js'});require("packages/goods-main/rt/wsc-tee-shop-shop-top-bar-local/rt/Main.js");$gwx66_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_58 || [];
function gz$gwx66_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'_p'])
Z([a,[1,'c075ee'],[3,' '],[[2,'+'],[1,'c7c275-'],[[7],[3,'c7c275Type']]]])
Z([[8],'tap',[[8],'en',[1,'navigateToList']]])
Z([3,'_tic'])
Z([3,'c75c06'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_58=true;
var x=['./packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_58_1()
var aTN=_v()
_(r,aTN)
if(_oz(z,0,e,s,gg)){aTN.wxVkey=1
var tUN=_mz(z,'view',['bind:tap',1,'class',1,'data-t',2],[],e,s,gg)
var eVN=_mz(z,'a',['bind:_init',4,'class',1,'name',2],[],e,s,gg)
_(tUN,eVN)
_(aTN,tUN)
}
aTN.wxXCkey=1
aTN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.wxml'] = [$gwx66_XC_58, './packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.wxml'] = $gwx66_XC_58( './packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.js";define("packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("fAyM",Object.assign({},require("~/v.js").modules,{fAyM:function(e,t,s){s.r(t);var a=s("Fcif"),i=s("9ZMt"),c=s("YeA1"),n=s("US/N"),d=s("AGZf"),r=s("KEq0"),o=s.n(r),h=s("1Uvd"),g={pageNum:1,pageSize:2,bizName:"promotion~cps"},p={props:{wrapperType:{type:String,default:"card"}},data:()=>({kdtId:"",buyerId:"",cpsConfigKey:"",goods:[],visible:!1}),computed:{bannerId(){return this.ctx.logger.getPageSpm()+"~cpsShopRecommend.0~0~"+Object(h.a)(8)}},created(){Object(c.b)(this,["kdtId","buyerId"]),this.cpsConfigKeyUnWatch=this.ctx.watch("cpsConfigKey",e=>{this.cpsConfigKey=e,this.fetch()})},destroyed(){this.cpsConfigKeyUnWatch&&this.cpsConfigKeyUnWatch()},methods:{fetch(){var{cpsConfigKey:e}=this;Object(n.default)({path:"/wscstatcenter/cps/queryCpsConfig.json",method:"GET",data:{params:JSON.stringify({configKeys:[e]})},withCredentials:!0}).then(t=>{if(t[e]){var{enable:s}=JSON.parse(t[e]);s&&this.getRecommendResultData()}}).catch(e=>{Object(d.a)(e.msg||"店铺配置获取失败")})},getRecommendResultData(){Object(n.default)({path:"/wscstatcenter/recommend/getRecommendResultData.json",method:"GET",data:{params:JSON.stringify(Object(a.a)({},g,{kdtId:this.kdtId,buyerId:this.buyerId}))},withCredentials:!0}).then(e=>{var{list:t=[]}=e;this.visible=!0,this.goods=t.map(e=>Object(a.a)({},e,{imageUrl:o()(e.imageUrl,"!300x0.jpg")})),this.ctx.logger&&this.ctx.logger.log({et:"view",ei:"component_view",en:"周边好物入口展示",params:{banner_id:this.bannerId}})}).catch(e=>{this.visible=!1,Object(d.a)(e.msg||"推荐列表获取失败")})},navigateToList(){var e=i.default.getEnv(),t={banner_id:this.bannerId};"web"===e&&(t.kdt_id=this.kdtId),this.ctx.dmc.navigate("CpsGoodsList",t)}},ud:!0};t.default=i.default.component(p)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.js'});require("packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main.js");$gwx66_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_59 || [];
function gz$gwx66_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
Z([[7],[3,'couponValidDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_59=true;
var x=['./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_59_1()
var oXN=_v()
_(r,oXN)
if(_oz(z,0,e,s,gg)){oXN.wxVkey=1
var xYN=_v()
_(oXN,xYN)
if(_oz(z,1,e,s,gg)){xYN.wxVkey=1
}
xYN.wxXCkey=1
}
oXN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.wxml'] = [$gwx66_XC_59, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.wxml'] = $gwx66_XC_59( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.wxml' );
	;__wxRoute = "packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.js";define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("1D6G",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"1D6G":function(e,t,r){r.r(t);var u=r("LbBz"),i={props:{info:Object,customStyle:{type:String,default:""}},data(){return{value:+this.info.value}},computed:{title(){return this.info.title},threshold(){var{threshold:e}=this.info,t=Number(e);return 0===t?"满任意金额可用":"满"+t+"元使用"},couponValidDesc(){return Object(u.a)(this.info)}}},o=r("9ZMt");t.default=o.default.component(i)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.js'});require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/coupon.js");$gwx66_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_60 || [];
function gz$gwx66_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
Z([3,'recommend-note-wrapper recommend-note-left'])
Z([[6],[[7],[3,'info']],[3,'title']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showBuyButton']])
Z([3,'_tic'])
Z([3,'icon-wrapper'])
Z([3,'eye-o'])
Z([3,'18px'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_60=true;
var x=['./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_60_1()
var f1N=_v()
_(r,f1N)
if(_oz(z,0,e,s,gg)){f1N.wxVkey=1
var c2N=_n('view')
_rz(z,c2N,'class',1,e,s,gg)
var h3N=_v()
_(c2N,h3N)
if(_oz(z,2,e,s,gg)){h3N.wxVkey=1
}
var o4N=_v()
_(c2N,o4N)
if(_oz(z,3,e,s,gg)){o4N.wxVkey=1
var c5N=_mz(z,'a',['bind:_init',4,'class',1,'name',2,'size',3],[],e,s,gg)
_(o4N,c5N)
}
h3N.wxXCkey=1
o4N.wxXCkey=1
o4N.wxXCkey=3
_(f1N,c2N)
}
f1N.wxXCkey=1
f1N.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.wxml'] = [$gwx66_XC_60, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.wxml'] = $gwx66_XC_60( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.wxml' );
	;__wxRoute = "packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.js";define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("36NZ",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"36NZ":function(t,e,i){i.r(e);var r=i("7dhF"),o={props:{info:Object,layoutConfig:Object,themeColors:Object},data(){var{sizeType:t=0,imageFillStyle:e=1,textStyleType:i=1}=this.layoutConfig;return{isWaterFall:+t===r.h.WATERFALL,bgImg:"background-image: url("+this.info.head_image_url+")",imageFillStyleClass:"recommend-note-banner__img-"+r.b[e],textStyleClass:"bold"===r.j[i]?"title-bold":""}},computed:{title(){return this.info.title||this.info.showNote},paddingTopStyle(){var{imageRatio:t=1}=this.layoutConfig,e={};if(!this.isWaterFall){var[i,o]=r.c[t].split("-");e="padding-top: "+ +o/+i*100+"%"}return e}},methods:{colorRbg(){if("object"==typeof this.themeColors["main-bg"]||!this.themeColors["main-bg"])return"238,10,36";var t=this.themeColors["main-bg"].toLowerCase().substring(1);if(3===t.length){for(var e="",i=0;i<3;i++)e+=t.substring(i,i+1).concat(t.substring(i,i+1));t=e}for(var r=[],o=0;o<6;o+=2){var s=t.substring(o,o+2);r.push(parseInt("0x"+s))}return r.join(",")}}},s=i("9ZMt");e.default=s.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.js'});require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/extra/note.js");$gwx66_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_61 || [];
function gz$gwx66_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ded2e'])
Z([3,'layout'])
Z([[7],[3,'isWaterfall']])
Z([3,'index'])
Z([3,'part'])
Z([[7],[3,'waterfallListParts']])
Z(z[3])
Z([3,'itemIndex'])
Z([3,'item'])
Z([[7],[3,'part']])
Z([3,'id'])
Z([3,'_p'])
Z([a,[3,'c56c9f '],[[7],[3,'layoutClass']],[3,' '],[[7],[3,'sizeTypeClass']],[3,' '],[[7],[3,'radiusTypeClass']]])
Z([[8],'tap',[[9],[[8],'en',[1,'handleClickNavigate']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'loggerParams']])
Z([[7],[3,'goodsMarginStyle']])
Z([[6],[[7],[3,'item']],[3,'capCardOpts']])
Z([3,'_tic'])
Z([3,'auto'])
Z([[7],[3,'showCornerMark']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'layoutConfig']],[3,'showRecommendTags']],[[6],[[7],[3,'item']],[3,'show_tags']]],[[6],[[6],[[7],[3,'item']],[3,'show_tags']],[1,0]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'extended_data']]]])
Z(z[11])
Z(z[11])
Z(z[11])
Z([a,[3,'ded2e__container '],[[7],[3,'containerClass']]])
Z([[9],[[9],[[8],'touchstart',[[8],'en',[1,'onTouchStart']]],[[8],'touchmove',[[8],'en',[1,'onTouchMove']]]],[[8],'touchend',[[8],'en',[1,'onTouchEnd']]]])
Z([1,10])
Z([1,true])
Z([[7],[3,'pageMarginStyle']])
Z(z[3])
Z(z[8])
Z([[7],[3,'list']])
Z(z[3])
Z([1,'c59b06'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'item_type']],[1,'coupon']])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3],z[12][4],z[12][3],z[12][6]])
Z(z[13])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'url']])
Z(z[15])
Z(z[17])
Z([[7],[3,'couponStyle']])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'item_type']],[1,'note']])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3],z[12][4],z[12][3],z[12][6]])
Z(z[13])
Z(z[14])
Z(z[39])
Z(z[15])
Z(z[17])
Z(z[43])
Z([[7],[3,'layoutConfig']])
Z([[7],[3,'themeColors']])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3],z[12][4],z[12][3],z[12][6]])
Z(z[13])
Z(z[14])
Z(z[39])
Z(z[15])
Z(z[16])
Z(z[17])
Z([[7],[3,'isSkyline']])
Z(z[18])
Z(z[19])
Z(z[20])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isSwipeLayout']],[[7],[3,'openSwipePagination']]],[[7],[3,'isSwipeLoadFinished']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isSwipeLayout']],[[7],[3,'openSwipePagination']]],[[2,'!'],[[7],[3,'isSwipeLoadFinished']]]])
Z([[7],[3,'showMoreButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_61=true;
var x=['./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_61_1()
var l7N=_mz(z,'view',['class',0,'data-ref',1],[],e,s,gg)
var a8N=_v()
_(l7N,a8N)
if(_oz(z,2,e,s,gg)){a8N.wxVkey=1
var e0N=_v()
_(a8N,e0N)
var bAO=function(xCO,oBO,oDO,gg){
var cFO=_v()
_(oDO,cFO)
var hGO=function(cIO,oHO,oJO,gg){
var aLO=_mz(z,'view',['bind:tap',11,'class',1,'data-t',2,'data-zt_view_data',3,'style',4],[],cIO,oHO,gg)
var tMO=_mz(z,'a',['_opt',16,'bind:_init',1,'mode',2],[],cIO,oHO,gg)
var eNO=_v()
_(tMO,eNO)
if(_oz(z,19,cIO,oHO,gg)){eNO.wxVkey=1
}
var bOO=_v()
_(tMO,bOO)
if(_oz(z,20,cIO,oHO,gg)){bOO.wxVkey=1
}
eNO.wxXCkey=1
bOO.wxXCkey=1
_(aLO,tMO)
_(oJO,aLO)
return oJO
}
cFO.wxXCkey=4
_2z(z,9,hGO,xCO,oBO,gg,cFO,'item','itemIndex','id')
return oDO
}
e0N.wxXCkey=4
_2z(z,5,bAO,e,s,gg,e0N,'part','index','index')
}
else{a8N.wxVkey=2
var oPO=_mz(z,'view',['bind:touchend',21,'bind:touchmove',1,'bind:touchstart',2,'class',3,'data-t',4,'lowerThreshold',5,'scrollX',6,'style',7],[],e,s,gg)
var fSO=_v()
_(oPO,fSO)
var cTO=function(oVO,hUO,cWO,gg){
var lYO=_n('view')
_rz(z,lYO,'class',33,oVO,hUO,gg)
var aZO=_v()
_(lYO,aZO)
if(_oz(z,34,oVO,hUO,gg)){aZO.wxVkey=1
var t1O=_mz(z,'view',['bind:tap',35,'class',1,'data-t',2,'data-zt_view_data',3,'href',4,'style',5],[],oVO,hUO,gg)
var e2O=_mz(z,'b',['bind:_init',41,'customStyle',1,'info',2],[],oVO,hUO,gg)
_(t1O,e2O)
_(aZO,t1O)
}
else if(_oz(z,44,oVO,hUO,gg)){aZO.wxVkey=2
var b3O=_mz(z,'view',['bind:tap',45,'class',1,'data-t',2,'data-zt_view_data',3,'href',4,'style',5],[],oVO,hUO,gg)
var o4O=_mz(z,'c',['bind:_init',51,'info',1,'layoutConfig',2,'themeColors',3],[],oVO,hUO,gg)
_(b3O,o4O)
_(aZO,b3O)
}
else{aZO.wxVkey=3
var x5O=_mz(z,'view',['bind:tap',55,'class',1,'data-t',2,'data-zt_view_data',3,'href',4,'style',5],[],oVO,hUO,gg)
var o6O=_mz(z,'a',['_opt',61,'bind:_init',1,'isSkyline',2,'mode',3],[],oVO,hUO,gg)
var f7O=_v()
_(o6O,f7O)
if(_oz(z,65,oVO,hUO,gg)){f7O.wxVkey=1
}
var c8O=_v()
_(o6O,c8O)
if(_oz(z,66,oVO,hUO,gg)){c8O.wxVkey=1
}
f7O.wxXCkey=1
c8O.wxXCkey=1
_(x5O,o6O)
_(aZO,x5O)
}
aZO.wxXCkey=1
aZO.wxXCkey=3
aZO.wxXCkey=3
aZO.wxXCkey=3
_(cWO,lYO)
return cWO
}
fSO.wxXCkey=4
_2z(z,31,cTO,e,s,gg,fSO,'item','index','index')
var xQO=_v()
_(oPO,xQO)
if(_oz(z,67,e,s,gg)){xQO.wxVkey=1
}
var oRO=_v()
_(oPO,oRO)
if(_oz(z,68,e,s,gg)){oRO.wxVkey=1
}
xQO.wxXCkey=1
oRO.wxXCkey=1
_(a8N,oPO)
}
var t9N=_v()
_(l7N,t9N)
if(_oz(z,69,e,s,gg)){t9N.wxVkey=1
}
a8N.wxXCkey=1
a8N.wxXCkey=3
a8N.wxXCkey=3
t9N.wxXCkey=1
_(r,l7N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.wxml'] = [$gwx66_XC_61, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.wxml'] = $gwx66_XC_61( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.wxml' );
	;__wxRoute = "packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.js";define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("XmqT",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{XmqT:function(t,i,e){e.r(i);var s=e("Fcif"),a=e("nqrh"),o=e("9ZMt"),r=e("DXKY"),h=e("YeA1"),n=e("7dhF"),d=e("poDo");var l={name:"CommonGoodsLayout",mixins:[a.a],props:{logger:Object},mounted(){this.observeGoodsView(),this.calculateCouponHeight()},destroyed(){this.stopViewObserver()},data(){return{couponStyle:"",isSwipeLoading:!1,isSwipeLoadFinished:!1,swipeLoadTimes:0,isSupportViewObserver:Object(d.d)(this.logger)}},computed:{isWaterfall(){var{layout:t,sizeType:i}=this;return+t===n.d.SMALL&&+i===n.h.WATERFALL},waterfallListParts(){var{list:t,isWaterfall:i}=this;return i?function(t,i){for(var e=[],s=0;s<t.length;s+=i)for(var a=0;a<i;a++)e[a]||(e[a]=[]),t[s+a]&&e[a].push(t[s+a]);return e}(t,2):t},isSwipeLayout(){return+this.layout===n.d.SWIPE},pageMarginStyle(){var{pageMargin:t,goodsMargin:i}=this,e="-"+i/2+"px";return"padding-left: "+t+"px; padding-right: "+t+"px; margin-left: "+e+"; margin-right: "+e+"; overflow: hidden;"},goodsMarginStyle(){var{goodsMargin:t}=this,i=t/2+"px",e="margin: "+i+"; ";return this.isSkyline&&(e="margin: "+t+"px "+i+";height: 100%"),e},layoutClass(){var{layout:t=0}=this;return n.e[t]},sizeTypeClass(){var{sizeType:t=0}=this;return n.i[t]},radiusTypeClass(){var{borderRadiusType:t=1}=this;return n.f[t]},containerClass(){return[this.layoutClass,this.widthClass,this.sizeTypeClass].join(" ")}},methods:{isShopRanking(){var{list:t}=this;return t.some(t=>t.show_ranking_info)},observeGoodsView(){this.isSupportViewObserver&&(this.viewObserver=this.logger.viewObserver(this,".cap-goods-layout__item"))},stopViewObserver(){var t;this.isSupportViewObserver&&(null==(t=this.viewObserver)||t.disconnect())},calculateCouponHeight(){var t="web"===o.default.getEnv()?".cap-goods-layout__container .cap-goods-layout__item":".cap-goods-layout__container >>> .cap-goods-layout__item";this.$nextTick(()=>{this.createSelectorQuery().select(t).boundingClientRect(t=>{t&&t.height>0&&(this.couponStyle="height: "+o.default.style.useTpx(t.height)+";")}).exec()})},handleBuyBtnClick(t,i){this.logger.log(Object(d.c)("click_buy",t)),this.$emit("handle-buy",t,i)},handleClickNavigate(t){var{url:i,item_type:e,alias:a,image_url:o,title:r,width:n,height:l,banner_id:u,alg:g,extended_data:c,menber_price:p}=t,{rank_no:v,rank_type:m}=c||{},w={};v&&m&&(w={rank_no:v,rank_type:m}),Object.assign(t,{goods_name:r||"",menberPrice:p||0});var{dmc:f}=Object(h.a)();this.logger.log(Object(d.c)("open_goods",t)),"goods"===e?f.navigate("GoodsDetail",Object(s.a)({alias:a,banner_id:u,alg:g},w),{bizParams:{pageType:"GoodsDetail",alias:a,image:{url:o,width:n,height:l},title:r}}):f.navigate(i)},setSwipeLoadingStatus(t){var{isSwipeLoading:i,isSwipeLoadFinished:e}=t,{swipeLoadMaxTimes:s,swipeLoadTimes:a}=this;this.isSwipeLoading=i,this.isSwipeLoadFinished=a>=s||e},lower(){this.triggerMove=!0},onTouchStart(t){if(this.isSwipeLayout){var{isSwipeLoading:i=!1,isSwipeLoadFinished:e=!1,swipeLoadTimes:s}=this,a=this.swipeLoadMaxTimes||this.swipeLoadMaxTimes;i||e||s>=a?this.isTouchStart=!1:(this.isTouchStart=!0,this.touchStart(t))}},onTouchMove(t){this.isSwipeLayout&&this.isTouchStart&&this.touchMove(t)},onTouchEnd(){if(this.isSwipeLayout){if(this.isTouchStart){this.deltaX>0&&(this.triggerMove=!1),"horizontal"===this.direction&&-this.deltaX>=60&&(this.isSwipeLoading=!0,this.swipeLoadTimes=++this.swipeLoadTimes,r.a.trigger("load-more-"+this.uniqueKey))}this.isTouchStart=!1}},touchStart(t){this.direction="",this.deltaX=0,this.deltaY=0,this.offsetX=0,this.offsetY=0,this.startX=t.touches[0].clientX,this.startY=t.touches[0].clientY},touchMove(t){var i=t.touches[0];this.deltaX=i.clientX-this.startX,this.deltaY=i.clientY-this.startY,this.offsetX=Math.abs(this.deltaX),this.offsetY=Math.abs(this.deltaY),this.direction=this.offsetX>this.offsetY?"horizontal":this.offsetX<this.offsetY?"vertical":""},onCountdownChange(t){this.$emit("tag-info-change",{status:t.status,itemIndex:t.itemIndex})}}};i.default=o.default.component(l)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.js'});require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/goods-layout.js");$gwx66_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_62 || [];
function gz$gwx66_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[6],[[7],[3,'layoutConfig']],[3,'buttonText']])
Z([[6],[[7],[3,'layoutConfig']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'layoutConfig']],[3,'imageRatio']])
Z([[7],[3,'isSkyline']])
Z([[6],[[7],[3,'layoutConfig']],[3,'layout']])
Z([[7],[3,'layoutConfig']])
Z([[7],[3,'list']])
Z([[7],[3,'logger']])
Z([[6],[[7],[3,'layoutConfig']],[3,'openSwipePagination']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showCornerMark']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showMoreButton']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showPriceLabel']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showSubTitle']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showUmpAmbience']])
Z([[7],[3,'themeColors']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_62=true;
var x=['./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_62_1()
var o0O=_mz(z,'a',['bind:_init',0,'buttonText',1,'imageFillStyle',1,'imageRatio',2,'isSkyline',3,'layout',4,'layoutConfig',5,'list',6,'logger',7,'openSwipePagination',8,'showCornerMark',9,'showMoreButton',10,'showOriginPrice',11,'showPriceLabel',12,'showSubTitle',13,'showUmpAmbience',14,'themeColors',15],[],e,s,gg)
_(r,o0O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.wxml'] = [$gwx66_XC_62, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.wxml'] = $gwx66_XC_62( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.wxml' );
	;__wxRoute = "packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.js";define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("JXQH",Object.assign({},require("~/v.js").modules,{JXQH:function(e,r,t){t.r(r);var o={props:{list:Array,layoutConfig:Object,themeColors:Object,logger:Object,isSkyline:Boolean},data(){},ud:!0},a=t("9ZMt");r.default=a.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.js'});require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/components/recommend-goods.js");$gwx66_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_63 || [];
function gz$gwx66_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'load',[[8],'en',[1,'onLoad']]])
Z([[7],[3,'finished']])
Z([3,'没有更多了'])
Z([[7],[3,'loading']])
Z([3,'i'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[[7],[3,'rmId']]],[[2,'==='],[[7],[3,'rmId']],[1,'b18-8']]]]],[[4],[[5],[[5],[1,'b18-19']],[[2,'==='],[[7],[3,'rmId']],[1,'b18-8']]]]],[[4],[[5],[[5],[1,'b18-8']],[[2,'==='],[[7],[3,'rmId']],[1,'b18-19']]]]],[[4],[[5],[[5],[[7],[3,'rmId']]],[[2,'==='],[[7],[3,'rmId']],[1,'b18-19']]]]],[[4],[[5],[[5],[[7],[3,'rmId']]],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b18-52']],[[2,'==='],[[7],[3,'rmId']],[1,'b4-1']]],[[2,'==='],[[7],[3,'rmId']],[1,'b39-11']]],[[2,'==='],[[7],[3,'rmId']],[1,'b21-11']]],[[2,'==='],[[7],[3,'rmId']],[1,'b19-10']]],[[2,'==='],[[7],[3,'rmId']],[1,'b20-3']]]]]],[[4],[[5],[[5],[[7],[3,'rmId']]],[[2,'==='],[[7],[3,'rmId']],[1,'b7-31']]]]]])
Z([3,'0'])
Z([[6],[[7],[3,'i']],[1,1]])
Z(z[1])
Z([[7],[3,'title']])
Z([[6],[[7],[3,'i']],[1,0]])
Z(z[1])
Z([[7],[3,'isSkyline']])
Z([[7],[3,'layoutConfig']])
Z([[7],[3,'recommendList']])
Z([[7],[3,'logger']])
Z([[7],[3,'themeColors']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_63=true;
var x=['./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_63_1()
var oBP=_v()
_(r,oBP)
if(_oz(z,0,e,s,gg)){oBP.wxVkey=1
var lCP=_mz(z,'b',['bind:_init',1,'bind:load',1,'data-t',2,'finished',3,'finishedText',4,'loading',5],[],e,s,gg)
var aDP=_v()
_(lCP,aDP)
var tEP=function(bGP,eFP,oHP,gg){
var oJP=_v()
_(oHP,oJP)
if(_oz(z,10,bGP,eFP,gg)){oJP.wxVkey=1
var fKP=_mz(z,'a',['bind:_init',11,'recommendTitle',1,'rmId',2],[],bGP,eFP,gg)
_(oJP,fKP)
}
oJP.wxXCkey=1
oJP.wxXCkey=3
return oHP
}
aDP.wxXCkey=4
_2z(z,8,tEP,e,s,gg,aDP,'i','index','0')
var cLP=_mz(z,'c',['bind:_init',14,'isSkyline',1,'layoutConfig',2,'list',3,'logger',4,'themeColors',5],[],e,s,gg)
_(lCP,cLP)
_(oBP,lCP)
}
oBP.wxXCkey=1
oBP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.wxml'] = [$gwx66_XC_63, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.wxml'] = $gwx66_XC_63( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.js";define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("+vb3",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+vb3":function(e,t,a){a.r(t);var i=a("eijD"),s=a("Fcif"),r=a("9ZMt"),o=a("YeA1"),n=a("mztD"),m=a("1Uvd"),h=a("zMoS"),c=a("US/N"),d=a("2wjL"),g=a("poDo"),u=a("7dhF"),l=a("w4n3"),p=a.n(l),b=a("PIyU"),f=getApp(),S={props:{defaultPageSize:Number,totalPageNum:{type:Number,default:1},useLoadMore:{type:Boolean,default:!1}},data(){return{isOpen:!1,loading:!1,finished:!1,recommendList:[],title:"更多精选商品",bizName:"",pageNum:1,pageSize:this.defaultPageSize||20,kdtId:"",layoutConfig:{layout:1},requestExtraParams:"",componentIndex:0,componentSign:"recService",pageRandomNumber:Object(m.a)(8),themeCSS:"",themeColors:{},offlineId:0,buyerId:0,logger:this.ctx.logger,extraParams:{},isControlRecommendShow:!1,enableShow:!1,miniprogram:{},isSkyline:!1}},computed:{isShow(){var{isControlRecommendShow:e,enableShow:t,recommendList:a,isOpen:i}=this;return e?t&&i&&a.length>0:i&&a.length>0}},created(){f.waitForEnterShop().then(()=>{this.initData()})},destroyed(){this.pageSizeWatch&&this.pageSizeWatch(),this.layoutConfigWatch&&this.layoutConfigWatch(),this.unwatchBizname&&this.unwatchBizname()},methods:{initData(){Object(o.b)(this,["title","kdtId","requestExtraParams","themeColors","themeCSS","offlineId","buyerId","extraParams","isControlRecommendShow","enableShow","miniprogram","isSkyline"]),this.unwatchBizname=this.ctx.watch("bizName",e=>{this.bizName=e,this.bizName&&this.getData()}),this.pageSizeWatch=this.ctx.watch("pageSize",e=>{"number"==typeof e&&(this.pageSize!==e&&this.getData(),this.pageSize=e)}),this.layoutConfigWatch=this.ctx.watch("layoutConfig",e=>{this.layoutConfig=Object(s.a)({},this.layoutConfig,e||{})})},getIsOpen(){var e=this;return Object(i.a)(function*(){var t,{bizName:a}=e;if("g~bottom"===a)return Promise.resolve({isOpen:!0});if(null!=(t=e.miniprogram)&&t.isTTApp)return Promise.resolve({isOpen:!1});var i="/wsctrade/recommend-config.json";return"uc~mg"===a&&(i="/wscuser/scrm/api/benefitcard/recommend-config.json"),Object(c.default)({method:"post",path:i,data:{bizName:a},withCredentials:!0})})()},getData(){var e=this;return Object(i.a)(function*(){var{isOpen:t=!1}=yield e.getIsOpen();e.isOpen=t,e.fetchList()})()},fetchList(){if(this.isOpen){var{pageNum:e,pageSize:t,bizName:a,kdtId:i,requestExtraParams:o,extraParams:m,title:l}=this;Object(c.default)({path:"/wscstatcenter/recommend/getRecommendResultData.json",data:{params:JSON.stringify({kdtId:i,pageNum:e,pageSize:t,bizName:a,buyerId:this.buyerId,extraParams:Object(s.a)({extraRecs:o,isMini:"web"!==r.default.getEnv(),storeId:this.offlineId,uuid:Object(h.a)(this.ctx.logger.getLogParams(),"user.uuid")},m)})},withCredentials:!0}).then(a=>{var{list:i,hasMore:r}=a;if((i=p()(i)).forEach((a,i)=>{var r=i+(e-1)*t,o=this.getBannerId(r),{rank_type:m,rank_no:h}=a.extended_data||{},c=a.algs,p={};m&&h&&(p={rank_type:m,rank_no:h});var f=Object(s.a)({item_id:a.id,item_type:a.item_type||"goods",banner_id:o,alg:c,recommend_name:l||"更多精选商品",component:this.componentSign},p);"coupon"===a.item_type&&(a.url=u.k.coupon+"?activityId="+a.activity_id),"note"===a.item_type&&(a.title||"uc~mg"!==this.bizName||(a.showNote=!0),a.url=u.k.note+"?noteAlias="+a.note_alias),"goods"===a.item_type&&(a.url=u.k.goods+"?alias="+a.alias),a.url=d.a.add(a.url,Object(s.a)({alg:c,banner_id:o},p)),a.banner_id=o,a.alg=c,g.a[a.item_type]&&(f=g.a[a.item_type](a,f)),a.image_url=Object(n.a)(a.image_url,"!400x0.jpg"),a.loggerParams=JSON.stringify(Object(g.c)("view",f)),a.capCardOpts=Object(b.a)(a,this.layoutConfig)}),this.useLoadMore?this.recommendList=[...this.recommendList,...i]:this.recommendList=[...i],this.ctx.event.emit("loadSuccess",i),!Object(g.d)(this.ctx.logger)){var o=i.map(e=>JSON.parse(e.loggerParams).params||{});this.ctx.logger.log(Object(g.c)("view",{view_objs:o}))}(!r||i.length<t||this.pageNum>=this.totalPageNum)&&(this.loading=!1,this.finished=!0)})}else this.finished=!0},getBannerId(e){var{pageRandomNumber:t,componentIndex:a}=this;return this.ctx.logger.getPageSpm()+"~"+this.componentSign+"."+(a+1)+"~"+e+"~"+t},onLoad(){this.useLoadMore&&(this.pageNum++,this.fetchList())}}};t.default=r.default.component(S)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.js'});require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/rt/Main.js");$gwx66_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_64 || [];
function gz$gwx66_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'recommendTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_64=true;
var x=['./packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_64_1()
var oNP=_v()
_(r,oNP)
if(_oz(z,0,e,s,gg)){oNP.wxVkey=1
}
oNP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.wxml'] = [$gwx66_XC_64, './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.wxml'];else __wxAppCode__['packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.wxml'] = $gwx66_XC_64( './packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.wxml' );
	;__wxRoute = "packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.js";define("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("MWcg",Object.assign({},require("~/v.js").modules,{MWcg:function(e,r,t){t.r(r);var n={name:"recommend-goods-title",props:{recommendTitle:String},ud:!0},o=t("9ZMt");r.default=o.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.js'});require("packages/goods-main/rt/wsc-tee-statcenter-recommend-goods-local/widgets/rt/RecommendGoodsTitle.js");