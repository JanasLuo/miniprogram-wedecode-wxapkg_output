var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/daifu/daifu',{"navigationBarTitleText":"代付详情","usingComponents":{"dialog":"/pages/common-components/dialog/dialog","login-layer":"/pages/common-components/login-layer/login-layer","watermarker":"/pages/common-components/watermarker/index"},"componentPlaceholder":{"watermarker":"view","login-layer":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addTemplateDependencies("pages/daifu/daifu",["common/toast/toast"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22 || [];
__WXML_GLOBAL__.ops_set.$gwx22=z;
__WXML_GLOBAL__.ops_init.$gwx22=true;
var nv_require=function(){var nnm={"p_./pages/daifu/tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/daifu/daifu.wxml']={};
f_['./pages/daifu/daifu.wxml']['priceModule'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/daifu/daifu.wxml']['priceModule']();
f_['./pages/daifu/daifu.wxml']['tools'] =f_['./pages/daifu/tools.wxs'] || nv_require("p_./pages/daifu/tools.wxs");
f_['./pages/daifu/daifu.wxml']['tools']();

f_['./pages/daifu/tools.wxs'] = nv_require("p_./pages/daifu/tools.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_timeCalaCache = ({nv_time:'0',nv_hour:'00',nv_minute:'00',nv_second:'00',});function nv_timeFormat(nv_time_sec){if (nv_time_sec == nv_timeCalaCache.nv_time){return(nv_timeCalaCache)};nv_timeCalaCache.nv_time = nv_time_sec;var nv_timeTemp = nv_parseInt(nv_time_sec);nv_timeCalaCache.nv_second = nv_timeTemp % 60 + '';if (nv_timeCalaCache.nv_second.nv_length < 2)nv_timeCalaCache.nv_second = '0' + nv_timeCalaCache.nv_second;;nv_timeTemp = nv_parseInt(nv_timeTemp / 60);nv_timeCalaCache.nv_minute = nv_timeTemp % 60 + '';if (nv_timeCalaCache.nv_minute.nv_length < 2)nv_timeCalaCache.nv_minute = '0' + nv_timeCalaCache.nv_minute;;nv_timeTemp = nv_parseInt(nv_timeTemp / 60);nv_timeCalaCache.nv_hour = nv_timeTemp + '';if (nv_timeCalaCache.nv_hour.nv_length < 2)nv_timeCalaCache.nv_hour = '0' + nv_timeCalaCache.nv_hour;;return(nv_timeCalaCache)};nv_module.nv_exports = ({nv_timeFormat:nv_timeFormat,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx22();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/daifu/daifu_model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function n(e){if(e&&e.__esModule)return e;var n={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(n[t]=e[t]);return n.default=e,n}function t(e,n){var s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;(0,r.getCookie)("wxapp_type");return new Promise(function(r,d){a.getLoginPromise().then(function(c){o.get(e,n,{success:function(o){if(o&&0!=Object.keys(o).length)if(13==o.errCode||13==o.errno){if(s>=1)return void d({code:77713,message:"登录失败或用户未授权"});a.doLogin().then(function(){r(t(e,n,++s))},function(e){d({code:e,message:"登录失败或用户未授权"})})}else e==f.view&&o.data&&0!=Object.keys(o).length&&delete(o=i({},o,o.data)).data,r(o);else d({code:-1,message:"抱歉，请求数据出错"})},fail:function(e){var n=e.code,t=e.message;d({code:n,message:t})}})}).catch(function(e){var n=e.code,t=e.message;d({code:n,message:t})})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.wxPay=exports.confirmOrder=exports.oldConfirmOrder=exports.oldLoadView=exports.loadView=void 0;var i=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},o=n(require("../../models/pay/pay_request.js")),a=n(require("../../common/login/login.js")),r=require("../../common/cookie-v2/cookie.js"),s=e(require("../../models/pay/btwlog")),d=e(require("@legos/js-security-jdxcx/index.js")),c=require("../../libs/sha256"),p="develop"===getApp().env,u=p?"https://beta-api.m.jd.com/api":"https://api.m.jd.com/api",f={view:u+"?functionId=platDFPay&client=m&clientVersion=1.0.0&appid=platpay-mini",oldView:"https://wq.jd.com/bases/daifu/view",confirm:"https://wq.jd.com/bases/daifu/confirm",wxPay:"https://wq.jd.com/dfpaygw/wxsapay"},l=new d.default({appId:"80f74",debug:!1,preRequest:!1,onSign:function(e){e.code},onRequestTokenRemotely:function(e){e.code,e.message},onRequestToken:function(e){e.code,e.message}});exports.loadView=function(e,n){s.default.payDaifu(null,"daifu-view-entry",{dfid:e,appId:n});var i={dfid:e,appId:p?"applet_4y76tL44_beta":n,source:"mini",action:"view"},o={dfid:e,functionId:"platDFPay",appid:"platpay-mini",loginType:"11",client:"m",clientVersion:"1.0.0",body:JSON.stringify(i)},a={};return a.functionId=o.functionId,a.appid=o.appid,a.client=o.client,a.clientVersion=o.clientVersion,a.body=(0,c.sha256_digest)(o.body).toString(),l.sign(a).then(function(e){return o.h5st=e.h5st,t(f.view,o)})},exports.oldLoadView=function(e){var n={dfid:e,t:Math.random()};return s.default.payDaifu(null,"daifu-oldview-entry",{dfid:e}),t(f.oldView,n)},exports.oldConfirmOrder=function(e){var n={dfid:e,t:Math.random()};return t(f.confirm,n)},exports.confirmOrder=function(e,n){var i={dfid:n,appId:p?"applet_4y76tL44_beta":e,source:"mini",action:"wxPay"},o={functionId:"platDFPay",appid:"platpay-mini",loginType:"11",client:"m",clientVersion:"1.0.0",body:JSON.stringify(i)},a={};return a.functionId=o.functionId,a.appid=o.appid,a.client=o.client,a.clientVersion=o.clientVersion,a.body=(0,c.sha256_digest)(o.body).toString(),l.sign(a).then(function(e){return o.h5st=e.h5st,new Promise(function(e,n){return t(u,o).then(function(t){if(t.code&&"0"==t.code)if(0==t.errno){var i=t.data||{},o=i.nonceStr,a=i.paySign,r=i.signType,s=i.timeStamp;wx.requestPayment({timeStamp:s,nonceStr:o,package:i.package,signType:r,paySign:a,success:function(n){e({payId:n.payId})},fail:function(e){n({code:-1,message:e.errMsg})}})}else n({code:-1,message:t.errorMsg||"支付不可用"});else n(t.code&&"601"==t.code?{code:t.code,message:t.echo||"限流"}:{code:t.code,message:t.echo||"网关接口调用失败"})},function(e){var t=e.code,i=e.message;n({code:t,message:i})})})})},exports.wxPay=function(e){var n={dealId:e,appid:getApp().appId,t:(new Date).getTime()};return new Promise(function(i,o){t(f.wxPay,n).then(function(n){0==n.errno&&n.data?wx.requestPayment({timeStamp:n.data.timeStamp,nonceStr:n.data.nonceStr,package:n.data.package,signType:n.data.signType,paySign:n.data.paySign,success:function(n){i(e)},fail:function(e){o({code:-1,message:e.errMsg})}}):o({code:n.errno,message:n.msg})},function(e){var n=e.code,t=e.message;o({code:n,message:t})})})};
},{isPage:false,isComponent:false,currentFile:'pages/daifu/daifu_model.js'});$gwx22_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_0 || [];
function gz$gwx22_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'pageState']],[1,'loading']])
Z([[2,'=='],[[7],[3,'pageState']],[1,'error']])
Z([[7],[3,'showNormalPage']])
Z([3,'wrap'])
Z([[10],[[7],[3,'owner']]])
Z([3,'head'])
Z([[9],[[9],[[9],[[8],'orderStatus',[[7],[3,'orderStatus']]],[[8],'totalAmount',[[7],[3,'totalAmount']]]],[[8],'remainingTime',[[7],[3,'remainingTime']]]],[[8],'countDownShow',[[7],[3,'countDownShow']]]])
Z([3,'payResult'])
Z([[9],[[8],'orderStatus',[[7],[3,'orderStatus']]],[[8],'followerList',[[7],[3,'followerList']]]])
Z([3,'tips'])
Z([[9],[[9],[[9],[[9],[[8],'totalNum',[[7],[3,'totalNum']]],[[8],'totalYunfei',[[7],[3,'totalYunfei']]]],[[8],'products',[[7],[3,'products']]]],[[8],'role',[[7],[3,'role']]]],[[8],'orderStatus',[[7],[3,'orderStatus']]]])
Z([3,'products'])
Z([[10],[[7],[3,'recvInfo']]])
Z([3,'recvInfo'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'totalAmount',[[7],[3,'totalAmount']]],[[8],'totalYunfei',[[7],[3,'totalYunfei']]]],[[8],'offPricetax',[[7],[3,'offPricetax']]]],[[8],'circularPackingtax',[[7],[3,'circularPackingtax']]]],[[8],'price',[[7],[3,'price']]]],[[8],'usedBalance',[[7],[3,'usedBalance']]]],[[8],'promotedAmount',[[7],[3,'promotedAmount']]]],[[8],'discountInfoList',[[7],[3,'discountInfoList']]]],[[8],'role',[[7],[3,'role']]]],[[8],'orderStatus',[[7],[3,'orderStatus']]]],[[8],'btnTap',[1,'footerBtnTap']]],[[8],'type',[1,'checkOrder']]])
Z([3,'priceInfo'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'role']],[1,'2']],[[2,'=='],[[7],[3,'orderStatus']],[1,'1']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'role']],[1,'1']],[[2,'||'],[[2,'=='],[[7],[3,'orderStatus']],[1,'2']],[[2,'=='],[[7],[3,'orderStatus']],[1,'3']]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'role']],[1,'2']],[[2,'||'],[[2,'=='],[[7],[3,'orderStatus']],[1,'2']],[[2,'=='],[[7],[3,'orderStatus']],[1,'3']]]])
Z(z[5])
Z(z[7])
Z([3,'pay_result'])
Z([[2,'||'],[[2,'=='],[[7],[3,'orderStatus']],[1,'2']],[[2,'=='],[[7],[3,'orderStatus']],[1,'3']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'countDownShow']],[[7],[3,'remainingTime']]],[[2,'=='],[[7],[3,'orderStatus']],[1,'1']]])
Z(z[9])
Z([[2,'!='],[[7],[3,'orderStatus']],[1,'2']])
Z([[2,'&&'],[[7],[3,'followerList']],[[2,'>'],[[6],[[7],[3,'followerList']],[3,'length']],[1,0]]])
Z([[7],[3,'followerList']])
Z([3,'index'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'2']])
Z(z[11])
Z([[2,'&&'],[[7],[3,'totalYunfei']],[[2,'!='],[[7],[3,'totalYunfei']],[1,'0.00']]])
Z(z[13])
Z(z[15])
Z([3,'price_detail_info'])
Z([a,[3,'padding-bottom: '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[7],[3,'role']],[1,'1']],[[2,'=='],[[7],[3,'orderStatus']],[1,'1']]],[1,''],[1,'46px;']]])
Z([[9],[[8],'text',[1,'商品总额']],[[8],'price',[[7],[3,'price']]]])
Z([3,'priceItem'])
Z([[2,'!='],[[7],[3,'promotedAmount']],[1,'0.00']])
Z([[9],[[9],[[8],'text',[1,'返现']],[[8],'price',[[7],[3,'promotedAmount']]]],[[8],'sign',[1,'-']]])
Z(z[37])
Z([[9],[[9],[[8],'text',[1,'运费']],[[8],'price',[[7],[3,'totalYunfei']]]],[[8],'sign',[1,'+']]])
Z(z[37])
Z([[2,'!='],[[7],[3,'offPricetax']],[1,'0.00']])
Z([[9],[[9],[[8],'text',[1,'税费']],[[8],'price',[[7],[3,'offPricetax']]]],[[8],'sign',[1,'+']]])
Z(z[37])
Z([[2,'!='],[[7],[3,'circularPackingtax']],[1,'0.00']])
Z([[9],[[9],[[8],'text',[1,'循环包装费']],[[8],'price',[[7],[3,'circularPackingtax']]]],[[8],'sign',[1,'+']]])
Z(z[37])
Z([[7],[3,'discountInfoList']])
Z(z[28])
Z([[9],[[9],[[8],'text',[[6],[[7],[3,'item']],[3,'dctType']]],[[8],'price',[[6],[[7],[3,'item']],[3,'dctAmount']]]],[[8],'sign',[1,'-']]])
Z(z[37])
Z([[2,'!='],[[7],[3,'usedBalance']],[1,'0.00']])
Z([[9],[[9],[[8],'text',[1,'余额']],[[8],'price',[[7],[3,'usedBalance']]]],[[8],'sign',[1,'-']]])
Z(z[37])
Z([[2,'&&'],[[2,'=='],[[7],[3,'role']],[1,'1']],[[2,'=='],[[7],[3,'orderStatus']],[1,'1']]])
Z(z[37])
Z([[7],[3,'sign']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[7],[3,'loginLayerData']])
Z([[7],[3,'waterMarkPin']])
Z(z[62])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_0=true;
var x=['./pages/daifu/daifu.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
d_[x[0]]["head"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':head'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["payResult"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':payResult'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',21,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,22,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,23,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tips"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':tips'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,25,e,s,gg)){oB.wxVkey=1
}
else if(_oz(z,26,e,s,gg)){oB.wxVkey=2
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,29,cF,fE,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
return hG
}
xC.wxXCkey=2
_2z(z,27,oD,e,s,gg,xC,'item','index','index')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["products"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':products'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,31,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["recvInfo"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':recvInfo'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["priceInfo"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':priceInfo'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',34,'style',1],[],e,s,gg)
var oH=_v()
_(oB,oH)
var cI=_oz(z,37,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],125,16)
var xC=_v()
_(oB,xC)
if(_oz(z,38,e,s,gg)){xC.wxVkey=1
var aL=_v()
_(xC,aL)
var tM=_oz(z,40,e,s,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],126,16)
}
var oP=_v()
_(oB,oP)
var xQ=_oz(z,42,e,s,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS=_1z(z,41,e,s,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],127,16)
var oD=_v()
_(oB,oD)
if(_oz(z,43,e,s,gg)){oD.wxVkey=1
var cT=_v()
_(oD,cT)
var hU=_oz(z,45,e,s,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW=_1z(z,44,e,s,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],128,22)
}
var fE=_v()
_(oB,fE)
if(_oz(z,46,e,s,gg)){fE.wxVkey=1
var oX=_v()
_(fE,oX)
var lY=_oz(z,48,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,47,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],129,22)
}
var e2=_v()
_(oB,e2)
var b3=function(x5,o4,o6,gg){
var c8=_v()
_(o6,c8)
var h9=_oz(z,52,x5,o4,gg)
var o0=_gd(x[0],h9,e_,d_)
if(o0){
var cAB=_1z(z,51,x5,o4,gg) || {}
var cur_globalf=gg.f
c8.wxXCkey=3
o0(cAB,cAB,c8,gg)
gg.f=cur_globalf
}
else _w(h9,x[0],130,16)
return o6
}
e2.wxXCkey=2
_2z(z,49,b3,e,s,gg,e2,'item','index','index')
var cF=_v()
_(oB,cF)
if(_oz(z,53,e,s,gg)){cF.wxVkey=1
var oBB=_v()
_(cF,oBB)
var lCB=_oz(z,55,e,s,gg)
var aDB=_gd(x[0],lCB,e_,d_)
if(aDB){
var tEB=_1z(z,54,e,s,gg) || {}
var cur_globalf=gg.f
oBB.wxXCkey=3
aDB(tEB,tEB,oBB,gg)
gg.f=cur_globalf
}
else _w(lCB,x[0],131,16)
}
var hG=_v()
_(oB,hG)
if(_oz(z,56,e,s,gg)){hG.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["priceItem"]=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var b=x[0]+':priceItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/daifu/daifu.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,58,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(r,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',3,e,s,gg)
var lK=_v()
_(hG,lK)
var aL=_oz(z,5,e,s,gg)
var tM=_gd(x[0],aL,e_,d_)
if(tM){
var eN=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[0],13,15)
var bO=_v()
_(hG,bO)
var oP=_oz(z,7,e,s,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],14,15)
var fS=_v()
_(hG,fS)
var cT=_oz(z,9,e,s,gg)
var hU=_gd(x[0],cT,e_,d_)
if(hU){
var oV=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
fS.wxXCkey=3
hU(oV,oV,fS,gg)
gg.f=cur_globalf
}
else _w(cT,x[0],15,15)
var cW=_v()
_(hG,cW)
var oX=_oz(z,11,e,s,gg)
var lY=_gd(x[0],oX,e_,d_)
if(lY){
var aZ=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[0],16,15)
var t1=_v()
_(hG,t1)
var e2=_oz(z,13,e,s,gg)
var b3=_gd(x[0],e2,e_,d_)
if(b3){
var o4=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[0],17,15)
var x5=_v()
_(hG,x5)
var o6=_oz(z,15,e,s,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],18,15)
var oH=_v()
_(hG,oH)
if(_oz(z,16,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,17,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,18,e,s,gg)){oJ.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
_(fE,hG)
}
var h9=_v()
_(r,h9)
var o0=_oz(z,60,e,s,gg)
var cAB=_gd(x[0],o0,e_,d_)
if(cAB){
var oBB=_1z(z,59,e,s,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[0],147,14)
var lCB=_n('login-layer')
_rz(z,lCB,'loginLayerData',61,e,s,gg)
_(r,lCB)
var cF=_v()
_(r,cF)
if(_oz(z,62,e,s,gg)){cF.wxVkey=1
var aDB=_n('watermarker')
_rz(z,aDB,'text',63,e,s,gg)
_(cF,aDB)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/daifu/daifu.wxml'] = [$gwx22_XC_0, './pages/daifu/daifu.wxml'];else __wxAppCode__['pages/daifu/daifu.wxml'] = $gwx22_XC_0( './pages/daifu/daifu.wxml' );
	;__wxRoute = "pages/daifu/daifu";__wxRouteBegin = true;__wxAppCurrentFile__="pages/daifu/daifu.js";define("pages/daifu/daifu.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function a(a){return a&&a.__esModule?a:{default:a}}function e(a){if(a&&a.__esModule)return a;var e={};if(null!=a)for(var t in a)Object.prototype.hasOwnProperty.call(a,t)&&(e[t]=a[t]);return e.default=a,e}var t=require("../../api/Ptag/Ptag_utils.js"),r=require("../../api/Ptag/report_manager"),i=e(require("../../common/toast/toast")),o=a(require("../../common/wxcontext")),d=e(require("../../common/fe_helper.js")),n=require("../../common/user_info"),s=require("../../bases/page.js"),u=e(require("./daifu_model.js")),f=a(require("../../models/pay/btwlog")),c={};c.DAIFU_PAGE_DAIFU_BUTTON_EXPOSURE="7419.1.32",c.DAIFU_PAGE_DAIFU_BUTTON_CLICK="7419.1.33",c.DAIFU_PAGE_NEED_PAY_EXPOSURE="7419.1.34",c.DAIFU_PAGE_WECHAT_PAY_BUTTON_CLICK="7419.1.35",c.DAIFU_PAGE_PAY_DONE_EXPOSURE="7419.1.36",c.DAIFU_PAGE_GOJD_BUTTON_CLICK="7419.1.37";var g=0,l=null;new s.JDPage({dfid:"",dealId:"",data:{pageState:"loading",showNormalPage:!1,loadErrorMsg:"网络繁忙，请稍候再试",loadErrorBtn:"刷新",owner:{nickname:"",logo:""},orderStatus:"1",totalAmount:"0.00",price:"0.00",role:"1",followerList:[],totalYunfei:"0.00",offPricetax:"0.00",circularPackingtax:"0.00",totalNum:0,products:[],discountInfoList:[],recvInfo:{userName:"",mobile:"",address:""},usedBalance:"0.00",promotedAmount:"0.00",loginLayerData:{hasImportLoginComponents:!0,isHideCloseLayerButton:!1},countDownShow:!0,remainingTime:"",isJxEnv:!1,waterMarkPin:""},onLoad:function(a){this.setData({isJxEnv:this.isJX()}),this.dfid=a.dfid,this.appId=a.appId,"0"!=a.isDegrade&&"1"!=a.isDegrade&&f.default.payDaifu(this.appId,"daifu-miss-isDegrade",{dfid:this.dfid}),this.isDegrade=a.isDegrade||"1",g=0,this.appId||f.default.payDaifu(null,"daifu-miss-appId",{dfid:this.dfid})},onShow:function(){this.setData({countDownShow:!0}),this.load(this.dfid)},onHide:function(){clearInterval(l)},onUnload:function(){clearInterval(l)},onShareAppMessage:function(){var a=this;setTimeout(function(){a.setData({countDownShow:!1})},200),t.PtagUtils.addPtag(c.DAIFU_PAGE_DAIFU_BUTTON_CLICK);var e="/pages/daifu/daifu?"+d.querystring({dfid:this.dfid,appId:this.appId,isDegrade:this.isDegrade});return{title:"请帮我付款",path:e,success:function(a){f.default.payDaifu(this.appId,"daifu-share-sucess",{dfid:this.dfid,path:e,res:a}),i.show({icon:i.ICON.SUCCESS,content:"已发送"})},fail:function(a){f.default.payDaifu(this.appId,"daifu-share-fail",{dfid:this.dfid,path:e,res:a}),"shareAppMessage:fail cancel"!=a.errMsg&&i.show({icon:i.ICON.WARNING,content:"发送失败，请重试"})}}},load:function(a){var e=this;a?(this.setData({totalNum:0}),this.showLoading(!0),("1"===this.isDegrade?u.oldLoadView:u.loadView)(a,this.appId).then(function(a){"0"==a.errCode?(e.data.owner.nickname=a.ownerNickname||"",e.data.owner.logo=d.getImg(a.ownerLogo),e.data.orderStatus=a.orderStatus,e.data.totalAmount=e.formatePrice(a.totalAmount),e.data.price=e.formatePrice(a.price),e.data.role=a.role,e.data.totalYunfei=e.formatePrice(a.totalYunfei),e.data.offPricetax=e.formatePrice(a.offPricetax),e.data.circularPackingtax=e.formatePrice(a.circularPackingtax),e.data.followerList=a.followerList||[],e.data.followerList&&e.data.followerList.forEach(function(a){a.payTime=e.formateTime(a.payTime)}),e.data.products=a.itemList||[],e.data.products.forEach(function(a){e.data.totalNum+=1*a.num,a.imgPath=d.getImg(a.imgPath),a.price=e.formatePrice(a.price)}),e.data.discountInfoList=a.discountInfoList||[],e.data.discountInfoList&&e.data.discountInfoList.forEach(function(a){a.dctAmount=e.formatePrice(a.dctAmount)}),e.data.recvInfo.userName=a.userName||"",e.data.recvInfo.mobile=a.phoneNum||"",e.data.recvInfo.address=a.address||"",e.data.usedBalance=e.formatePrice(a.usedBalance),e.data.promotedAmount=e.formatePrice(a.promotedAmount),e.dealId=a.dealId||"",e.data.waterMarkPin=a.waterMarkPin||"",e.data.pageState="normal",e.data.showNormalPage=!0,"1"==e.data.role&&"1"==e.data.orderStatus&&r.ReportManager.addPtagExposure(c.DAIFU_PAGE_DAIFU_BUTTON_EXPOSURE),"1"==e.data.orderStatus&&r.ReportManager.addPtagExposure(c.DAIFU_PAGE_NEED_PAY_EXPOSURE),"2"==e.data.orderStatus&&r.ReportManager.addPtagExposure(c.DAIFU_PAGE_PAY_DONE_EXPOSURE),e.data.remainingTime=a.autoShowCancelTime||"",e.setData(e.data),e.startCountDown().then(function(){e.setData({orderStatus:"3"})}).catch(function(a){e.setData({countDownShow:!1})})):"10006"==a.errCode?(f.default.payDaifu(e.appId,"daifu-need-auth",{dfid:e.dfid,isDegrade:e.isDegrade}),e.dealId=a.dealId,e.wxAuthorize(a.dealId)):(f.default.payDaifu(e.appId,"daifu-view-errcodeerr",{dfid:e.dfid,isDegrade:e.isDegrade,res:a}),e.setData({pageState:"error",showNormalPage:!1,loadErrorMsg:a.errMsg||"网络繁忙，请稍候再试",loadErrorBtn:"刷新"}))},function(a){var t=a.code,r=a.message;f.default.payDaifu(e.appId,"daifu-view-requesterr",{dfid:e.dfid,isDegrade:e.isDegrade,code:t,message:r}),e.setData({pageState:"error",showNormalPage:!1,loadErrorMsg:r||"网络繁忙，请稍候再试",loadErrorBtn:"刷新"})})):this.setData({pageState:"error",showNormalPage:!1,loadErrorMsg:"网络繁忙，请稍候再试",loadErrorBtn:"刷新"})},refresh:function(){this.load(this.dfid)},wxAuthorize:function(a){var e=this;g>=1?e.setAuthErrorPage():(g++,wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]||(0,n.getWXAuth)().then(function(){e.refresh()}).catch(function(a){console.error("授权失败",a),e.setAuthErrorPage()})},fail:function(a){e.setAuthErrorPage()}}))},setErrorPage:function(){g=0,this.setData({pageState:"error",showNormalPage:!1,loadErrorMsg:"网络繁忙，请稍候再试",loadErrorBtn:"刷新"})},setAuthErrorPage:function(){g=0,this.setData({pageState:"error",showNormalPage:!1,loadErrorMsg:"您未授权获取用户信息，无法使用找人代付",loadErrorBtn:"重新授权"})},formatePrice:function(a){return a?(parseInt(a)/100).toFixed(2):"0.00"},formateTime:function(a){var e=new Date(1e3*parseInt(a));return e.getFullYear()+"-"+((e.getMonth()+1<10?"0"+(e.getMonth()+1):e.getMonth()+1)+"-")+((e.getDate()<10?"0"+e.getDate():e.getDate())+" ")+((e.getHours()<10?"0"+e.getHours():e.getHours())+":")+((e.getMinutes()<10?"0"+e.getMinutes():e.getMinutes())+":")+(e.getSeconds()<10?"0"+e.getSeconds():e.getSeconds())},showLoading:function(a){this.setData({pageState:a?"loading":"normal"})},startCountDown:function(){var a=this;return new Promise(function(e,t){clearInterval(l),!a.data.remainingTime||a.data.remainingTime<=0||a.data.remainingTime>86400?t():l=setInterval(function(){if(a.data.remainingTime<=1)return clearInterval(l),void e();a.setData({remainingTime:a.data.remainingTime-1})},1e3)})},footerBtnTap:function(a){var e=this;switch(a.currentTarget.dataset.type){case"checkOrder":this.$goto("/pages/order/detail/detail",{id:this.dealId},"redirectTo");break;case"goToJd":t.PtagUtils.addPtag(c.DAIFU_PAGE_GOJD_BUTTON_CLICK),this.data.isJxEnv?this.$goto("/pages/pingou/index/index",{},"redirectTo"):this.$goto("/pages/index/index",{},"redirectTo");break;case"wxPay":t.PtagUtils.addPtag(c.DAIFU_PAGE_WECHAT_PAY_BUTTON_CLICK),this.showLoading(!0),"1"===this.isDegrade?u.oldConfirmOrder(this.dfid).then(function(a){e.showLoading(!1),"0"==a.errCode&&u.wxPay(a.dfPayId).then(function(a){f.default.payDaifu(e.appId,"daifu-oldpay-finish",{dfid:e.dfid,isDegrade:e.isDegrade,dealId:a}),e.load(e.dfid)},function(a){var t=a.code,r=a.message;f.default.payDaifu(e.appId,"daifu-oldpay-payerr",{dfid:e.dfid,isDegrade:e.isDegrade,code:t,message:r}),r="requestPayment:fail cancel"==r?"取消支付":"支付失败",i.show({icon:i.ICON.WARNING,content:r||"网络繁忙，请稍候再试"})})},function(a){var t=a.code,r=a.message;f.default.payDaifu(e.appId,"daifu-oldpay-confirmordererr",{dfid:e.dfid,isDegrade:e.isDegrade,code:t,message:r}),e.showLoading(!1),i.show({icon:i.ICON.WARNING,content:r||"网络繁忙，请稍候再试"})}):u.confirmOrder(this.appId,this.dfid).then(function(a){f.default.payDaifu(e.appId,"daifu-pay-finish",{dfid:e.dfid,isDegrade:e.isDegrade}),e.showLoading(!1),a.payId&&e.load(e.dfid)},function(a){var t=a.code,r=a.message;f.default.payDaifu(e.appId,"daifu-pay-err",{dfid:e.dfid,isDegrade:e.isDegrade,code:t,message:r}),e.showLoading(!1),r="requestPayment:fail cancel"==r?"取消支付":"支付失败",i.show({icon:i.ICON.WARNING,content:r||"网络繁忙，请稍候再试"})})}},isJX:function(){return 2==o.default.JD.cookie.get("wxapp_type")}});
},{isPage:true,isComponent:true,currentFile:'pages/daifu/daifu.js'});require("pages/daifu/daifu.js");