var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/channel-page/channel-page.json'] = {"usingComponents":{"nav-bar":"../../components/nav-bar/index","location":"../../components/location/location","headerSearch":"../../components/header-search/header-search","drop-red-envelope-popup":"../../components/drop-red-envelope-popup/drop-red-envelope-popup","wm-sticky":"../../components/wm-sticky/index","sort":"../../components/poi-sort/poi-sort","msg-box":"../../components/msg-box/msg-box","tile-container":"../../components/tile-src/components/tile-container/index","activity-float":"../../components/activity-float/index","activity-float-entrance":"../../components/activity-float-entrance/index","new-user":"../../components/new-user/index","coupon-new-user":"../../components/new-user-discount/index","new-user-animation-pop":"../../components/new-user-animation-pop/index","mach-custom-container":"../../components/mach-container/index","banner":"../../components/tile-src/components/tile-banner/index","sub-category-small":"./components/sub-category-small/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"enablePullDownRefresh":true,"navigationBarTitleText":"超市便利 外卖到家","navigationStyle":"custom","navigationBarBackgroundColor":"#FFFFFF","backgroundTextStyle":"dark","backgroundColor":"#f5f5f5"};
		__wxAppCode__['pages/channel-page/components/sub-category-small/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/channel-page/channel-page.wxml"]=["./pages/base-template.wxml","./pages/channel-page/sub-category/sub-category-tp.wxml","./pages/index/template/index-occupied/index-occupied.wxml","./pages/index/template/index-occupied/poi-list-occupied.wxml","./pages/index/template/now-loading/now-loading.wxml",];var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2 || [];
function gz$gwx2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_1)return __WXML_GLOBAL__.ops_cached.$gwx2_1
__WXML_GLOBAL__.ops_cached.$gwx2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sub-category-tp'])
Z([[2,'>'],[[6],[[7],[3,'subCategory']],[3,'length']],[1,1]])
Z([a,[3,'sub-category-container '],[[2,'?:'],[[7],[3,'noBg']],[1,'category-no-bg'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'sortFixed']],[1,'sub-category-padding'],[1,'']]])
Z([3,'sort'])
Z([[7],[3,'subCategory']])
Z([[7],[3,'index']])
Z([a,[3,'sub-category-item '],[[2,'?:'],[[2,'==='],[[7],[3,'currentSubCategory']],[[7],[3,'index']]],[1,'sub-category-active'],[1,'']]])
Z([3,'onClickSubCategory'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'code']])
Z(z[5])
Z([a,[3,'sub-category-image '],[[2,'?:'],[[7],[3,'sortFixed']],[1,'sub-category-image-fixed'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'tag_icon']])
Z([a,[3,'sub-category-bubble '],[[2,'?:'],[[7],[3,'sortFixed']],[1,'sub-category-bubble-fixed'],[1,'']]])
Z([3,'heightFix'])
Z(z[12])
Z([a,z[11][1],z[11][2]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'icon']],[1,'https://p0.meituan.net/waimaiwxapp/36a7fb322a62b93bd50caf0ab90c6cec2882.png']])
Z([a,[3,'sub-category-name '],[[2,'?:'],[[7],[3,'sortFixed']],[1,'sub-category-suction-top'],[1,'']],z[2][3],[[2,'?:'],[[2,'=='],[[7],[3,'currentSubCategory']],[[7],[3,'index']]],[1,'sub-category-font-active'],[1,'']]])
Z([3,'sub-category-name-inline'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_1);return __WXML_GLOBAL__.ops_cached.$gwx2_1
}
__WXML_GLOBAL__.ops_set.$gwx2=z;
__WXML_GLOBAL__.ops_init.$gwx2=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/channel-page/sub-category/sub-category-tp.wxml'];d_[x[0]]={}
d_[x[0]]["sub-category-tp"]=function(e,s,r,gg){
var z=gz$gwx2_1()
var b=x[0]+':sub-category-tp'
r.wxVkey=b
gg.f=$gdc(f_["./pages/channel-page/sub-category/sub-category-tp.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'scroll-view',['scrollX',-1,'class',2,'id',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_n('view')
_rz(z,oJ,'class',6,hG,cF,gg)
var lK=_mz(z,'view',['catchtap',7,'data-cate',1,'data-code',2,'data-currentsubcategory',3],[],hG,cF,gg)
var aL=_n('view')
_rz(z,aL,'class',11,hG,cF,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,12,hG,cF,gg)){tM.wxVkey=1
var eN=_mz(z,'image',['class',13,'mode',1,'src',2],[],hG,cF,gg)
_(tM,eN)
}
var bO=_mz(z,'image',['class',16,'src',1],[],hG,cF,gg)
_(aL,bO)
tM.wxXCkey=1
_(lK,aL)
var oP=_n('view')
_rz(z,oP,'class',18,hG,cF,gg)
var xQ=_n('view')
_rz(z,xQ,'class',19,hG,cF,gg)
var oR=_oz(z,20,hG,cF,gg)
_(xQ,oR)
_(oP,xQ)
_(lK,oP)
_(oJ,lK)
_(oH,oJ)
return oH
}
oD.wxXCkey=2
_2z(z,4,fE,e,s,gg,oD,'item','index','{{index}}')
_(oB,xC)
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
var z=gz$gwx2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/channel-page/sub-category/sub-category-tp.wxml'] = [$gwx2, './pages/channel-page/sub-category/sub-category-tp.wxml'];else __wxAppCode__['pages/channel-page/sub-category/sub-category-tp.wxml'] = $gwx2( './pages/channel-page/sub-category/sub-category-tp.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22npm/r2x/module-container/lib/container/index\x22]{position:relative}\n[is\x3d\x22sub-trade/restaurant/sg-scroll-view/sg-scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22sub_medicine2/medicine2/pages/wmp/drug-poi/scroll-view/scroll-view\x22]{display:block;overflow:hidden;position:relative}\n",])();setCssToHead([],undefined,{path:"./pages/channel-page/app.wxss"})();;__wxAppCode__['pages/channel-page/sub-category/sub-category-tp.wxss'] = setCssToHead([],undefined,{path:"./pages/channel-page/sub-category/sub-category-tp.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/channel-page/');$gwx2_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_0 || [];
function gz$gwx2_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([a,[3,'page-container content-wrapper fst-root '],[[2,'?:'],[[6],[[7],[3,'tileContainer']],[3,'isHomeFollowApp']],[1,'follow-app'],[1,'']],[3,' no-banner']])
Z([[7],[3,'isDataLoaded']])
Z([3,'guide-bubble'])
Z([3,'closeGuide'])
Z([3,'showGuide'])
Z([3,'index'])
Z([1,1])
Z([3,'main,sub_meituan'])
Z([[6],[[7],[3,'tileContainer']],[3,'background']])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'customTitleBar']],[3,'height']])
Z([3,'tileContainerOnLXEvent'])
Z([3,'tileContainerOnMessage'])
Z([3,'tileContainer'])
Z([[6],[[7],[3,'tileContainer']],[3,'$loading']])
Z([[6],[[7],[3,'tileContainer']],[3,'$modules']])
Z([[6],[[7],[3,'tileContainer']],[3,'$modulesData']])
Z(z[13])
Z([1,true])
Z([3,'native-top'])
Z([3,'onNavbarHeightConfirm'])
Z(z[18])
Z([3,'true'])
Z([[2,'?:'],[[7],[3,'showNavLoc']],[[7],[3,'pageTitle']],[1,'']])
Z([3,'index-nav-content'])
Z([3,'content'])
Z([3,'onClickAddress'])
Z([3,'location-view'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'showNavLoc']]],[[6],[[7],[3,'tileContainer']],[3,'$loading']]],[[6],[[7],[3,'tileContainer']],[3,'isHomePageNearby']]])
Z([3,'transparent'])
Z([3,'onGetLocation'])
Z(z[18])
Z([[7],[3,'locName']])
Z([3,'home-nav'])
Z([[7],[3,'locationInit']])
Z([3,'260rpx'])
Z([3,'dj-f2e8ac938836e20f'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'tileContainer']],[3,'$loading']]],[[2,'!'],[[6],[[7],[3,'nowLoading']],[3,'show']]]],[[2,'!'],[[6],[[7],[3,'error']],[3,'show']]]])
Z([3,'index-search-wrap'])
Z([[7],[3,'showNavLoc']])
Z([3,'onClickSearch'])
Z(z[18])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[3,'sm_type_sg_home_navigation']])
Z([[7],[3,'searchCategoryType']])
Z([3,'p_channelpage'])
Z(z[37])
Z([3,'top-wrapper'])
Z(z[46])
Z([3,'header-index-wrapper'])
Z(z[40])
Z(z[18])
Z(z[42])
Z(z[43])
Z(z[44])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEBANNER']]],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEBANNER']]],[3,'banner_list']]],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEBANNER']]],[3,'banner_list']],[3,'length']]])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEBANNER']]],[3,'banner_list']])
Z([3,'onLXEvent'])
Z([[7],[3,'TILEBANNER']])
Z(z[37])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[3,'hasData']]])
Z([3,'goPreview'])
Z([3,'_moreGiftClick'])
Z([3,'_moreGoodsClick'])
Z([3,'_moreGoodsView'])
Z([3,'_newUserBuyClick'])
Z([3,'onNewUserRegionCouponClick'])
Z([3,'_newUserCouponView'])
Z([3,'_newUserGoodsClick'])
Z([3,'_newUserGoodsView'])
Z([3,'_newUserModuleClick'])
Z([3,'_newUserView'])
Z([[7],[3,'category_code']])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']])
Z([[7],[3,'second_category_type']])
Z([[7],[3,'TILENEWUSER']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEKINGKONGMACHNEW']]],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEKINGKONGMACHNEW']]],[3,'json_data']]],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEKINGKONGMACHNEW']]],[3,'json_data']],[3,'primary_filter_condlist']]],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEKINGKONGMACHNEW']]],[3,'json_data']],[3,'primary_filter_condlist']],[3,'length']]])
Z([3,'onClickKingkongCategory'])
Z([3,'kingkong-scroll'])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEKINGKONGMACHNEW']]],[3,'json_data']])
Z([[7],[3,'TILEKINGKONGMACHNEW']])
Z(z[79])
Z([3,'margin-top: 16rpx;'])
Z([3,'supermarket-home-scroll-kingkong-wxapp'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'tileContainer']],[3,'$listError']]],[[2,'!'],[[6],[[7],[3,'tileContainer']],[3,'$listLoading']]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILESORT']]],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILESORT']]],[3,'sortInfo']]],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILESORT']]],[3,'sortInfo']],[3,'sortList']]])
Z([[7],[3,'TILESORT']])
Z([3,'sort'])
Z(z[86])
Z([[7],[3,'sortFixed']])
Z([3,'channel-page-sticky'])
Z([[7],[3,'navbarHeight']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'headerHeight',[[2,'?:'],[[7],[3,'sortFixed']],[1,0],[[7],[3,'headerHeight']]]],[[8],'categoryType',[[7],[3,'categoryType']]]],[[8],'getSuctionTopHeight',[[7],[3,'getSuctionTopHeight']]]],[[8],'sortFixed',[[7],[3,'sortFixed']]]],[[8],'subCategory',[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILESUBCAT']]],[3,'category_info']]]],[[8],'currentSubCategory',[[7],[3,'currentSubCategory']]]])
Z([3,'sub-category-tp'])
Z(z[12])
Z([3,'onClickFixedBlank'])
Z([3,'onClickKeyWord'])
Z([3,'onClickFixedSortList'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'sortFixed']]],[1,'sort-index'],[1,'sort-fixed']])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILESORT']]],[3,'sortInfo']])
Z([[7],[3,'navbarHeightRpx']])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEPOICARDMACH']]])
Z([[7],[3,'TILEPOICARDMACH']])
Z([3,'poi'])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEPOICARDMACH']]],[3,'poiList']])
Z(z[6])
Z([3,'margin-bottom:18rpx;'])
Z([[2,'==='],[[6],[[7],[3,'poi']],[3,'template_id']],[1,'supermarket-poi-card']])
Z([3,'sgwx'])
Z([[6],[[7],[3,'poi']],[3,'json_data']])
Z(z[101])
Z([3,'mach_shangou-supermarket-poi-card-style'])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEPOICARDMACH']]],[3,'poiList']],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEPOICARDMACH']]],[3,'poiList']],[3,'length']]])
Z([3,'load-more'])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'pageListInfo']],[3,'poi_has_next_page']])
Z(z[112])
Z([3,'ui-loader ui-circle'])
Z([3,'努力加载中...'])
Z([3,'no-more'])
Z([3,'更多商家接入中，敬请期待！'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'category_info']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'category_info']],[3,'length']],[1,1]]])
Z(z[88])
Z(z[89])
Z(z[90])
Z([[2,'==='],[[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'sub_navi_style']],[1,6]])
Z([3,'onClickSubCategorySmall'])
Z([[7],[3,'categoryType']])
Z(z[88])
Z([[6],[[7],[3,'tileContainer']],[3,'stid']])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'category_info']])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'sub_navi_style']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'noBg',[[6],[[7],[3,'tileContainer']],[3,'isHomeFollowApp']]],[[8],'headerHeight',[[2,'?:'],[[7],[3,'sortFixed']],[1,0],[[7],[3,'headerHeight']]]]],[[8],'categoryType',[[7],[3,'categoryType']]]],[[8],'getSuctionTopHeight',[[7],[3,'getSuctionTopHeight']]]],[[8],'sortFixed',[[7],[3,'sortFixed']]]],[[8],'subCategory',[[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'category_info']]]],[[8],'currentSubCategory',[[7],[3,'currentSubCategory']]]])
Z(z[92])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'cardList']],[3,'poiList']])
Z(z[101])
Z(z[102])
Z(z[132])
Z(z[6])
Z([a,[3,'margin-bottom:18rpx; margin-top: '],[[2,'?:'],[[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'category_info']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'subNavInfo']],[3,'category_info']],[3,'length']],[1,1]]],[1,4],[1,16]],[3,'rpx;']])
Z(z[106])
Z(z[107])
Z(z[108])
Z(z[101])
Z(z[110])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tileContainer']],[3,'cardList']],[3,'poiList']],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'cardList']],[3,'poiList']],[3,'length']]])
Z(z[112])
Z(z[113])
Z(z[112])
Z(z[115])
Z(z[116])
Z([3,'no-more follow-app'])
Z([3,'已经到底啦'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'tileContainer']],[3,'$loading']]],[[6],[[7],[3,'tileContainer']],[3,'$listLoading']]])
Z([3,'__fst_judge_target'])
Z([3,'visibility:hidden;'])
Z(z[14])
Z([3,'occupied-wrapper'])
Z([3,'padding-top:184rpx;'])
Z([[6],[[7],[3,'tileContainer']],[3,'$listError']])
Z([3,'error-box'])
Z(z[29])
Z([3,'listErrorBtnClick'])
Z([3,'no-business'])
Z(z[18])
Z([[6],[[7],[3,'tileContainer']],[3,'$listErrorText']])
Z(z[18])
Z([[6],[[7],[3,'tileContainer']],[3,'$listErrorConfirm']])
Z([[10],[[7],[3,'nowLoading']]])
Z([3,'now-loading'])
Z(z[37])
Z([[7],[3,'floatData']])
Z([3,'showToast'])
Z(z[169])
Z([[7],[3,'activityFloatLxLab']])
Z([[2,'&&'],[[7],[3,'dropEnvelopeData']],[[2,'!'],[[7],[3,'isShowDropAnimate']]]])
Z([[6],[[7],[3,'dropEnvelopeData']],[3,'backgroundColor']])
Z([3,'onDropRedEnvelopePopupHide'])
Z([3,'dropRedShow'])
Z([3,'onClickGoToUse'])
Z([[6],[[7],[3,'dropEnvelopeData']],[3,'envelopeList']])
Z([[6],[[7],[3,'dropEnvelopeData']],[3,'headerImageUrl']])
Z([[7],[3,'dropEnvelopeData']])
Z([3,'msg-box-con'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'msgflag']],[[2,'!'],[[7],[3,'dropEnvelopeData']]]],[[2,'!'],[[7],[3,'isShowDropAnimate']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[3,'showCountDown']]],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[3,'newUserCouponList']],[3,'length']]],[[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[3,'type']],[1,2]]])
Z([[7],[3,'isShowMsgBox']])
Z([[2,'?:'],[[7],[3,'nendLocalDelayTime']],[1,1],[1,'']])
Z([[7],[3,'msgRequestArgs']])
Z([[7],[3,'msgRes']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hideNewUserModule']]],[[7],[3,'newUserCouponTip']]])
Z([a,[3,'coupon-new-user-tip '],[[7],[3,'newUserModuleCloseAnimate']]])
Z([[7],[3,'newUserCouponTip']])
Z([3,'newUserCouponModuleShowFloat'])
Z([3,'onClickNewUserCouponFloat'])
Z([3,'onHideNewUserModule'])
Z([[2,'*'],[[6],[[7],[3,'newUserCouponTip']],[3,'auto_close_time']],[1,1000]])
Z(z[190])
Z([3,'float-top'])
Z([[7],[3,'showNewUserAnimationPop']])
Z([3,'new-user-pop'])
Z([3,'hideNewUserPop'])
Z([3,'newUserPopBtnClick'])
Z(z[71])
Z([[2,'||'],[[7],[3,'newUserCouponTip']],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILENEWUSER']]],[3,'newUserRegion']],[3,'newUserCouponList']],[1,0]]])
Z(z[73])
Z([3,'activity-float-entrance-pit'])
Z([[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEACTFLOAT']]])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEACTFLOAT']]],[3,'act_uuid']])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEACTFLOAT']]],[3,'inner_url']])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEACTFLOAT']]],[3,'float_icon']])
Z([[6],[[6],[[6],[[7],[3,'tileContainer']],[3,'$modulesData']],[[7],[3,'TILEACTFLOAT']]],[3,'stid']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_0=true;
var x=['./pages/channel-page/channel-page.wxml','./sub-category/sub-category-tp.wxml','../base-template.wxml','../index/template/index-occupied/poi-list-occupied.wxml','../index/template/index-occupied/index-occupied.wxml','../index/template/now-loading/now-loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_0_1()
var xC=e_[x[0]].i
_ai(xC,x[1],e_,x[0],1,1)
var oD=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var fE=e_[x[0]].j
var cF=e_[x[0]].i
var hG=_v()
_(oD,hG)
if(_oz(z,2,e,s,gg)){hG.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',3,e,s,gg)
var oP=_mz(z,'guide-collection',['bind:closeCbk',4,'bind:showCbk',1,'curPage',2,'mode',3,'packageType',4],[],e,s,gg)
_(bO,oP)
_(hG,bO)
}
_ic(x[2],e_,x[0],e,s,oD,gg);
var xQ=_mz(z,'tile-container',['background',9,'baseTop',1,'bind:lx',2,'bind:message',3,'id',4,'loading',5,'modules',6,'modulesData',7,'name',8,'useSticky',9],[],e,s,gg)
var cT=_n('view')
_rz(z,cT,'slot',19,e,s,gg)
var oV=_mz(z,'nav-bar',['bind:onNavbarHeightConfirm',20,'showBack',1,'showlightning',2,'title',3],[],e,s,gg)
var cW=_mz(z,'view',['class',24,'slot',1],[],e,s,gg)
var lY=_mz(z,'view',['catchtap',26,'class',1,'hidden',2],[],e,s,gg)
var aZ=_mz(z,'location',['backgroundStyle',29,'bind:onGetLocation',1,'hideComponent',2,'locName',3,'locStyle',4,'locationInit',5,'maxWidth',6,'sceneToken',7],[],e,s,gg)
_(lY,aZ)
_(cW,lY)
var oX=_v()
_(cW,oX)
if(_oz(z,37,e,s,gg)){oX.wxVkey=1
var t1=_mz(z,'view',['class',38,'hidden',1],[],e,s,gg)
var e2=_mz(z,'headerSearch',['bind:onClickSearch',40,'isShowSearchRecommendWords',1,'searchData',2,'searchCategoryType',3,'srcPage',4],[],e,s,gg)
_(t1,e2)
_(oX,t1)
}
oX.wxXCkey=1
oX.wxXCkey=3
_(oV,cW)
_(cT,oV)
var hU=_v()
_(cT,hU)
if(_oz(z,45,e,s,gg)){hU.wxVkey=1
var b3=_mz(z,'view',['class',46,'id',1],[],e,s,gg)
_(hU,b3)
var o4=_n('view')
_rz(z,o4,'class',48,e,s,gg)
var x5=_mz(z,'headerSearch',['bind:onClickSearch',49,'isShowSearchRecommendWords',1,'searchData',2,'searchCategoryType',3,'srcPage',4],[],e,s,gg)
_(o4,x5)
_(hU,o4)
}
hU.wxXCkey=1
hU.wxXCkey=3
_(xQ,cT)
var oR=_v()
_(xQ,oR)
if(_oz(z,54,e,s,gg)){oR.wxVkey=1
var o6=_mz(z,'banner',['bannerList',55,'bind:lx',1,'slot',2],[],e,s,gg)
_(oR,o6)
}
var fS=_v()
_(xQ,fS)
if(_oz(z,58,e,s,gg)){fS.wxVkey=1
var f7=_v()
_(fS,f7)
if(_oz(z,59,e,s,gg)){f7.wxVkey=1
var o0=_mz(z,'new-user',['bind:goPreview',60,'bind:moreGiftClick',1,'bind:moreGoodsClick',2,'bind:moreGoodsView',3,'bind:newUserBuyClick',4,'bind:newUserCouponClick',5,'bind:newUserCouponView',6,'bind:newUserGoodsClick',7,'bind:newUserGoodsView',8,'bind:newUserModuleClick',9,'bind:newUserView',10,'categoryCode',11,'newUserRegion',12,'secondCategoryType',13,'slot',14],[],e,s,gg)
_(f7,o0)
}
var c8=_v()
_(fS,c8)
if(_oz(z,75,e,s,gg)){c8.wxVkey=1
var cAB=_mz(z,'mach-custom-container',['bind:clickKingkongCategoryChange',76,'id',1,'machData',2,'moduleId',3,'slot',4,'styles',5,'templateId',6],[],e,s,gg)
_(c8,cAB)
}
var h9=_v()
_(fS,h9)
if(_oz(z,83,e,s,gg)){h9.wxVkey=1
var oBB=_v()
_(h9,oBB)
if(_oz(z,84,e,s,gg)){oBB.wxVkey=1
var tEB=_n('view')
_rz(z,tEB,'slot',85,e,s,gg)
var eFB=_mz(z,'view',['class',86,'id',1],[],e,s,gg)
var bGB=_mz(z,'wm-sticky',['forceDock',88,'id',1,'top',2],[],e,s,gg)
var oHB=_v()
_(bGB,oHB)
var xIB=_oz(z,92,e,s,gg)
var oJB=_gd(x[0],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,91,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[0],1,4306)
var cLB=_mz(z,'sort',['bind:message',93,'bind:onclickblank',1,'bind:onclickkeyword',2,'bind:onclicksortlist',3,'myClass',4,'sortInfo',5,'topOffset',6],[],e,s,gg)
_(bGB,cLB)
_(eFB,bGB)
_(tEB,eFB)
_(oBB,tEB)
}
var lCB=_v()
_(h9,lCB)
if(_oz(z,100,e,s,gg)){lCB.wxVkey=1
var hMB=_n('view')
_rz(z,hMB,'slot',101,e,s,gg)
var oNB=_v()
_(hMB,oNB)
var cOB=function(lQB,oPB,aRB,gg){
var eTB=_n('view')
_rz(z,eTB,'style',105,lQB,oPB,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,106,lQB,oPB,gg)){bUB.wxVkey=1
var oVB=_mz(z,'mach-custom-container',['biz',107,'machData',1,'moduleId',2,'templateId',3],[],lQB,oPB,gg)
_(bUB,oVB)
}
bUB.wxXCkey=1
bUB.wxXCkey=3
_(aRB,eTB)
return aRB
}
oNB.wxXCkey=4
_2z(z,103,cOB,e,s,gg,oNB,'poi','index','index')
_(lCB,hMB)
}
var aDB=_v()
_(h9,aDB)
if(_oz(z,111,e,s,gg)){aDB.wxVkey=1
var xWB=_n('view')
_rz(z,xWB,'slot',112,e,s,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,113,e,s,gg)){oXB.wxVkey=1
var fYB=_n('view')
_rz(z,fYB,'class',114,e,s,gg)
var cZB=_n('view')
_rz(z,cZB,'class',115,e,s,gg)
_(fYB,cZB)
var h1B=_n('view')
var o2B=_oz(z,116,e,s,gg)
_(h1B,o2B)
_(fYB,h1B)
_(oXB,fYB)
}
else{oXB.wxVkey=2
var c3B=_n('view')
_rz(z,c3B,'class',117,e,s,gg)
var o4B=_oz(z,118,e,s,gg)
_(c3B,o4B)
_(oXB,c3B)
}
oXB.wxXCkey=1
_(aDB,xWB)
}
oBB.wxXCkey=1
oBB.wxXCkey=3
lCB.wxXCkey=1
lCB.wxXCkey=3
aDB.wxXCkey=1
}
f7.wxXCkey=1
f7.wxXCkey=3
c8.wxXCkey=1
c8.wxXCkey=3
h9.wxXCkey=1
h9.wxXCkey=3
}
oR.wxXCkey=1
oR.wxXCkey=3
fS.wxXCkey=1
fS.wxXCkey=3
_(oD,xQ)
var oH=_v()
_(oD,oH)
if(_oz(z,119,e,s,gg)){oH.wxVkey=1
var l5B=_mz(z,'wm-sticky',['forceDock',120,'id',1,'top',2],[],e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,123,e,s,gg)){a6B.wxVkey=1
var t7B=_mz(z,'sub-category-small',['bind:onClickSubCategorySmall',124,'categoryType',1,'isSticky',2,'stid',3,'subCategory',4,'subNavStyle',5],[],e,s,gg)
_(a6B,t7B)
}
else{a6B.wxVkey=2
var e8B=_v()
_(a6B,e8B)
var b9B=_oz(z,131,e,s,gg)
var o0B=_gd(x[0],b9B,e_,d_)
if(o0B){
var xAC=_1z(z,130,e,s,gg) || {}
var cur_globalf=gg.f
e8B.wxXCkey=3
o0B(xAC,xAC,e8B,gg)
gg.f=cur_globalf
}
else _w(b9B,x[0],1,6320)
}
a6B.wxXCkey=1
a6B.wxXCkey=3
_(oH,l5B)
}
var cI=_v()
_(oD,cI)
if(_oz(z,132,e,s,gg)){cI.wxVkey=1
var oBC=_n('view')
_rz(z,oBC,'slot',133,e,s,gg)
var fCC=_v()
_(oBC,fCC)
var cDC=function(oFC,hEC,cGC,gg){
var lIC=_n('view')
_rz(z,lIC,'style',137,oFC,hEC,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,138,oFC,hEC,gg)){aJC.wxVkey=1
var tKC=_mz(z,'mach-custom-container',['biz',139,'machData',1,'moduleId',2,'templateId',3],[],oFC,hEC,gg)
_(aJC,tKC)
}
aJC.wxXCkey=1
aJC.wxXCkey=3
_(cGC,lIC)
return cGC
}
fCC.wxXCkey=4
_2z(z,135,cDC,e,s,gg,fCC,'poi','index','index')
_(cI,oBC)
}
var oJ=_v()
_(oD,oJ)
if(_oz(z,143,e,s,gg)){oJ.wxVkey=1
var eLC=_n('view')
_rz(z,eLC,'slot',144,e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,145,e,s,gg)){bMC.wxVkey=1
var oNC=_n('view')
_rz(z,oNC,'class',146,e,s,gg)
var xOC=_n('view')
_rz(z,xOC,'class',147,e,s,gg)
_(oNC,xOC)
var oPC=_n('view')
var fQC=_oz(z,148,e,s,gg)
_(oPC,fQC)
_(oNC,oPC)
_(bMC,oNC)
}
else{bMC.wxVkey=2
var cRC=_n('view')
_rz(z,cRC,'class',149,e,s,gg)
var hSC=_oz(z,150,e,s,gg)
_(cRC,hSC)
_(bMC,cRC)
}
bMC.wxXCkey=1
_(oJ,eLC)
}
var lK=_v()
_(oD,lK)
if(_oz(z,151,e,s,gg)){lK.wxVkey=1
var oTC=_n('view')
var cUC=e_[x[0]].j
_ic(x[3],e_,x[0],e,s,oTC,gg);
cUC.pop()
_(lK,oTC)
}
var oVC=_mz(z,'view',['class',152,'style',1],[],e,s,gg)
_(oD,oVC)
var aL=_v()
_(oD,aL)
if(_oz(z,154,e,s,gg)){aL.wxVkey=1
var lWC=_mz(z,'view',['class',155,'style',1],[],e,s,gg)
var aXC=e_[x[0]].j
_ic(x[4],e_,x[0],e,s,lWC,gg);
aXC.pop()
_(aL,lWC)
}
var tM=_v()
_(oD,tM)
if(_oz(z,157,e,s,gg)){tM.wxVkey=1
var tYC=_n('view')
var eZC=_n('view')
_rz(z,eZC,'class',158,e,s,gg)
var b1C=_mz(z,'error',['bgColor',159,'bind:tabErrorBase',1,'img',2,'isInner',3,'messageList',4,'show',5,'textConfirm',6],[],e,s,gg)
_(eZC,b1C)
_(tYC,eZC)
_(tM,tYC)
}
_ai(cF,x[5],e_,x[0],1,8177)
var o2C=_v()
_(oD,o2C)
var x3C=_oz(z,167,e,s,gg)
var o4C=_gd(x[0],x3C,e_,d_)
if(o4C){
var f5C=_1z(z,166,e,s,gg) || {}
var cur_globalf=gg.f
o2C.wxXCkey=3
o4C(f5C,f5C,o2C,gg)
gg.f=cur_globalf
}
else _w(x3C,x[0],1,8251)
var eN=_v()
_(oD,eN)
if(_oz(z,168,e,s,gg)){eN.wxVkey=1
var c6C=_v()
_(eN,c6C)
if(_oz(z,169,e,s,gg)){c6C.wxVkey=1
var o0C=_mz(z,'activity-float',['bind:clickCallBack',170,'floatData',1,'lxLab',2],[],e,s,gg)
_(c6C,o0C)
}
var h7C=_v()
_(eN,h7C)
if(_oz(z,173,e,s,gg)){h7C.wxVkey=1
var lAD=_mz(z,'drop-red-envelope-popup',['backgroundColor',174,'bind:dropRedEnvelopePopupHide',1,'bind:dropRedShow',2,'bind:onClickGoToUse',3,'envelopeList',4,'headerImageUrl',5,'showed',6],[],e,s,gg)
_(h7C,lAD)
}
var aBD=_n('view')
_rz(z,aBD,'class',181,e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,182,e,s,gg)){tCD.wxVkey=1
var eDD=_mz(z,'msg-box',['hasCouponNewUserFloatBottom',183,'isshow',1,'localDelayTime',2,'msgRequestArgs',3,'msgRes',4],[],e,s,gg)
_(tCD,eDD)
}
tCD.wxXCkey=1
tCD.wxXCkey=3
_(eN,aBD)
var o8C=_v()
_(eN,o8C)
if(_oz(z,188,e,s,gg)){o8C.wxVkey=1
var bED=_n('view')
_rz(z,bED,'class',189,e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,190,e,s,gg)){oFD.wxVkey=1
var xGD=_mz(z,'coupon-new-user',['bind:newUserCouponModuleShow',191,'bind:onClickNewUserCoupon',1,'bind:onHideModule',2,'closeCountDown',3,'newUserCouponTip',4,'posType',5],[],e,s,gg)
_(oFD,xGD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
_(o8C,bED)
}
var c9C=_v()
_(eN,c9C)
if(_oz(z,197,e,s,gg)){c9C.wxVkey=1
var oHD=_n('view')
_rz(z,oHD,'class',198,e,s,gg)
var fID=_mz(z,'new-user-animation-pop',['bind:hideNewUserPop',199,'bind:useBtnClick',1,'categoryCode',2,'newUserCoupon',3,'secondCategoryType',4],[],e,s,gg)
_(oHD,fID)
_(c9C,oHD)
}
var cJD=_n('view')
_rz(z,cJD,'class',204,e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,205,e,s,gg)){hKD.wxVkey=1
var oLD=_mz(z,'activity-float-entrance',['activityId',206,'activityUrl',1,'imgUrl',2,'stid',3],[],e,s,gg)
_(hKD,oLD)
}
hKD.wxXCkey=1
hKD.wxXCkey=3
_(eN,cJD)
c6C.wxXCkey=1
c6C.wxXCkey=3
h7C.wxXCkey=1
h7C.wxXCkey=3
o8C.wxXCkey=1
o8C.wxXCkey=3
c9C.wxXCkey=1
c9C.wxXCkey=3
}
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
tM.wxXCkey=3
eN.wxXCkey=1
eN.wxXCkey=3
cF.pop()
fE.pop()
_(r,oD)
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/channel-page/channel-page.wxml'] = [$gwx2_XC_0, './pages/channel-page/channel-page.wxml'];else __wxAppCode__['pages/channel-page/channel-page.wxml'] = $gwx2_XC_0( './pages/channel-page/channel-page.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/channel-page/channel-page.wxss'] = setCssToHead([".",[1],"kingkong-container{background:#fff;display:flex;flex-wrap:wrap;justify-content:flex-start;margin-bottom:",[0,33],";padding:",[0,20]," 0 0 ",[0,49],";width:100%}\n.",[1],"kingkong-item{height:",[0,124],";margin-bottom:",[0,28],";margin-right:",[0,53],";width:",[0,88],"}\n.",[1],"kingkong-item-icon{background:#f7f7f7;height:",[0,88],";width:",[0,88],"}\n.",[1],"kingkong-item-name{background:#f7f7f7;height:",[0,26],";margin-top:",[0,10],";width:",[0,88],"}\n.",[1],"lately-bought-container{margin-bottom:",[0,33],";width:100%}\n.",[1],"lately-bought-scroll{overflow:hidden;white-space:nowrap;width:100%}\n.",[1],"lately-bought-title{background:#f7f7f7;height:",[0,50],";margin-left:",[0,32],";margin-top:",[0,30],";width:",[0,200],"}\n.",[1],"lately-bought-content{display:flex;flex-direction:row;height:",[0,151],";padding:",[0,57]," ",[0,32]," 0;width:",[0,598],"}\n.",[1],"lately-bought-left{display:flex;flex-wrap:wrap;width:",[0,246],"}\n.",[1],"lately-bought-right{display:flex;margin-left:",[0,26],";width:",[0,326],"}\n.",[1],"hot-sale-container{background:#fff;display:flex;flex-direction:column;height:",[0,395],";justify-content:flex-start;width:100%}\n.",[1],"hot-sale-title{background:#f7f7f7;height:",[0,50],";margin-left:",[0,32],";margin-top:",[0,30],";width:",[0,200],"}\n.",[1],"hot-sale-scroll{overflow:hidden;white-space:nowrap;width:100%}\n.",[1],"hot-sale-scroll-item{background:#fff;display:inline-block;height:",[0,290],";margin:",[0,22]," ",[0,-8]," ",[0,23]," ",[0,32],";width:",[0,200],"}\n.",[1],"hot-sale-product-area{align-items:center;display:flex;height:",[0,148],";justify-content:center;position:relative;width:",[0,200],"}\n.",[1],"hot-sale-product-image{background:#f7f7f7;border-radius:",[0,6],";height:",[0,148],";width:",[0,200],"}\n.",[1],"hot-sale-price-area{width:",[0,120],"}\n.",[1],"hot-sale-price-area,.",[1],"hot-sale-product-name{background:#f7f7f7;height:",[0,28],";margin-top:",[0,16],"}\n.",[1],"hot-sale-product-name{width:",[0,200],"}\n.",[1],"hot-sale-poi-info{background:#f7f7f7;height:",[0,28],";margin-top:",[0,16],";width:",[0,200],"}\n.",[1],"poi-list-occupied{background:#fff;margin-top:",[0,20],";width:100%}\n.",[1],"poi-list-title{background:#f7f7f7;height:",[0,50],";margin-bottom:",[0,2],";margin-left:",[0,32],";margin-top:",[0,64],";width:",[0,200],"}\n.",[1],"poi-list-title-two{margin-top:0}\n.",[1],"poi-list-title-top{height:",[0,24],"}\n.",[1],"poi-sort-container{display:flex;flex-direction:row;height:",[0,42],";padding:",[0,32]," ",[0,32]," ",[0,8],";widows:100%}\n.",[1],"poi-sort-item-left{background:#f7f7f7;height:",[0,42],";width:",[0,143],"}\n.",[1],"poi-sort-item-middle{margin-left:",[0,284],"}\n.",[1],"poi-sort-item-middle,.",[1],"poi-sort-item-right{background:#f7f7f7;height:",[0,42],";width:",[0,114],"}\n.",[1],"poi-sort-item-right{margin-left:",[0,31],"}\n.",[1],"poi-list-wrapper{display:flex;flex-direction:row;justify-content:space-between;margin-bottom:",[0,14],";padding:",[0,20]," ",[0,32],"}\n.",[1],"poi-list-image{background-color:#f7f7f7;border-radius:",[0,6],";height:",[0,110],";width:",[0,144],"}\n.",[1],"poi-list-right-area{height:",[0,148],";width:",[0,521],"}\n.",[1],"sub-category-container{background:#fff;border-bottom:1px solid #f2f1f0;overflow:hidden;white-space:nowrap;width:100%;z-index:98}\n.",[1],"category-no-bg{background:transparent;border-bottom:0}\n.",[1],"sub-category-container.",[1],"sub-category-padding{background:#fff;border-bottom:1px solid #f2f1f0}\n.",[1],"sub-category-container.",[1],"sub-category-padding .",[1],"sub-category-item{padding-top:",[0,8],"}\n.",[1],"sub-category-item{box-sizing:border-box;display:inline-block;max-width:",[0,164],";min-width:",[0,140],";overflow:visible;padding-bottom:",[0,12],";padding-top:",[0,20],";text-align:center}\n.",[1],"sub-category-active{border-radius:",[0,1]," ",[0,1]," ",[0,0]," ",[0,0],";bottom:",[0,-3],";position:relative}\n.",[1],"sub-category-image{display:block;height:",[0,100],";margin:0 auto;overflow:visible;position:relative;width:",[0,100],"}\n.",[1],"sub-category-image-fixed{height:",[0,70],";width:",[0,70],"}\n.",[1],"sub-category-name{color:#575859;display:inline-block;font-family:PingFangSC-Regular;font-size:0;height:42rxp;margin-top:",[0,11],";max-width:100%;padding:",[0,5]," ",[0,16],";text-align:center}\n.",[1],"sub-category-font-active{background:linear-gradient(90deg,#33a0ff,#0a77f5);border-radius:",[0,20],";color:#fff;font-family:PingFangSC-Semibold;font-weight:700;position:relative}\n.",[1],"sub-category-name-inline{display:inline-block;font-size:",[0,24],";height:",[0,32],";line-height:",[0,32],";max-width:100%;overflow:hidden;position:relative;text-overflow:ellipsis;white-space:nowrap;z-index:1}\n.",[1],"sub-category-suction-top{margin-top:",[0,4],"}\n.",[1],"sub-category-suction-top .",[1],"sub-category-name-inline{font-size:",[0,22],"}\n.",[1],"sub-category-bubble{height:",[0,48],";left:",[0,60],";position:absolute;top:",[0,-12],";z-index:1}\n.",[1],"sub-category-bubble-fixed{left:",[0,46],"}\nbody{color:#666;font-size:",[0,22],"}\n.",[1],"location-view{display:inline-block;margin-left:",[0,15],";position:relative;vertical-align:middle;z-index:3}\n.",[1],"page-container{min-height:100vh;overflow:visible}\n.",[1],"page-container,.",[1],"top-wrapper{background:#fff;position:relative}\n.",[1],"top-wrapper{width:100%;z-index:100}\n.",[1],"tab-wrapper.",[1],"boxshadow{box-shadow:",[0,0]," ",[0,6]," ",[0,10]," 0 rgba(0,0,0,.05)}\n.",[1],"header-index-wrapper{padding:0 ",[0,24],"}\n.",[1],"tab-wrapper{width:100%}\n.",[1],"content-wrapper{-webkit-overflow-scrolling:touch;background-image:linear-gradient(-180deg,#fff ",[0,596],",#f5f5f5 ",[0,746],");overflow-y:scroll;position:relative;width:100%}\n.",[1],"content-wrapper.",[1],"no-banner{background-image:linear-gradient(-180deg,#fff ",[0,416],",#f5f5f5 ",[0,566],")}\n.",[1],"content-wrapper.",[1],"follow-app{background-color:#f5f5f6;background-image:none}\n.",[1],"content-loading{background:#fff;left:0;position:absolute}\n.",[1],"content-loading-content{bottom:",[0,30],";left:0;position:absolute;text-align:center;width:100%}\n.",[1],"content-loading-txt{color:#999;display:inline-block;font-size:",[0,24],";line-height:",[0,33],";padding-left:",[0,6],";vertical-align:top}\n.",[1],"loading-wrapper{bottom:0;position:fixed;top:0;width:100%;z-index:102}\n.",[1],"occupied-wrapper{background:#fff;height:100%;left:0;position:absolute;top:0;width:100%;z-index:1}\n.",[1],"guide-margin-fix{background:#ffcf5b;height:",[0,55],";position:fixed;top:0;width:100%;z-index:99}\n.",[1],"top-wrapper-guide-margin{margin-top:",[0,55],"}\n.",[1],"guide-bubble{position:fixed;right:",[0,16],";top:0;z-index:101}\n.",[1],"scroll{overflow-y:scroll;white-space:nowrap}\n.",[1],"banner{background:#fff;height:",[0,190],";padding:",[0,20],"}\n.",[1],"kingkong{overflow:hidden;padding-top:",[0,48],"}\n.",[1],"kingkong-default{height:",[0,276],";left:0;position:absolute;width:",[0,750],"}\n.",[1],"lately-bought{margin-top:",[0,48],";overflow:hidden}\n.",[1],"lately-bought-text{color:#33312d;font-size:",[0,40],";line-height:",[0,48],";padding-bottom:",[0,24],";padding-left:",[0,32],"}\n.",[1],"component-title,.",[1],"nearby-text{color:#33312d;font-size:",[0,40],";line-height:",[0,48],";padding-bottom:",[0,10],";padding-left:",[0,32],"}\n.",[1],"fix-header{box-shadow:",[0,0]," ",[0,6]," ",[0,10]," 0 rgba(0,0,0,.05);position:fixed;width:100%}\n.",[1],"cut-off-line{background:#fff;height:",[0,34],";width:100%}\n.",[1],"load-more{align-items:center;color:#999;display:flex;font-size:",[0,24],";height:",[0,120],";justify-content:center;width:100%}\n.",[1],"load-more .",[1],"ui-loader:before,.",[1],"no-more{background:#fff}\n.",[1],"no-more{align-items:center;color:#999;display:flex;font-size:",[0,24],";justify-content:center;padding:",[0,20]," ",[0,20]," ",[0,50],"}\n.",[1],"no-more.",[1],"follow-app{background:transparent;color:#666}\n.",[1],"no-more::after,.",[1],"no-more::before{background:#e4e4e4;content:\x22\x22;flex:1;height:",[0,1],"}\n.",[1],"no-more::before{margin-right:",[0,20],"}\n.",[1],"no-more::after{margin-left:",[0,20],"}\n.",[1],"content-loading{align-items:center;background:#eee;border-radius:",[0,6],";bottom:",[0,0],";box-sizing:border-box;color:#666;display:flex;flex-flow:column nowrap;font-size:",[0,28],";justify-content:center;position:fixed;top:",[0,0],";width:100%}\n.",[1],"float-activity{bottom:",[0,300],";position:fixed;right:",[0,20],"}\n.",[1],"float-activity,.",[1],"float-activity wx-image{height:",[0,120],";width:",[0,120],"}\n.",[1],"index-search-wrap{flex:1;padding:0 ",[0,30]," 0 ",[0,8],"}\n.",[1],"content-wrapper .",[1],"sort-fixed{padding-top:",[0,24],"}\n.",[1],"error-box{height:",[0,600],";z-index:0}\n.",[1],"error-box,.",[1],"msg-box-con{position:relative}\n.",[1],"coupon-new-user-tip{left:",[0,15],";position:fixed;top:",[0,100],";z-index:100000000}\n.",[1],"new-user-content{position:relative}\n@keyframes moveTop{from{opacity:1;top:",[0,100],"}\nto{opacity:0;top:",[0,-200],"}\n}@keyframes moveDwon{from{opacity:1;top:",[0,100],"}\nto{opacity:0;top:",[0,800],";width:0}\n}.",[1],"new-user-module-move-top{animation:moveTop 1s;top:",[0,-200],"}\n.",[1],"new-user-module-move-down{animation:moveDwon 1s;opacity:0}\n.",[1],"activity-float-entrance-pit{bottom:",[0,372],";height:",[0,120],";position:fixed;right:",[0,12],";width:",[0,120],";z-index:3}\n.",[1],"index-nav-content{flex:1}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/channel-page/channel-page.wxss:1:2929)",{path:"./pages/channel-page/channel-page.wxss"});
}$gwx2_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_1 || [];
function gz$gwx2_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'subCategory']],[[2,'>'],[[6],[[7],[3,'subCategory']],[3,'length']],[1,1]]])
Z([a,[3,'sub-navigation-wrap '],[[2,'?:'],[[7],[3,'isSticky']],[1,'sub-nav-wrap-sticky'],[1,'']]])
Z([a,[3,'sub-navigation '],[[2,'?:'],[[7],[3,'isSticky']],[1,'sub-nav-sticky'],[1,'']]])
Z([1,true])
Z([a,[3,'cate-item-'],[[7],[3,'needScrollIndex']]])
Z([3,'center'])
Z([[7],[3,'isSticky']])
Z([[2,'?:'],[[7],[3,'isSticky']],[1,'white-space: nowrap; height:72rpx'],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'*'],[[7],[3,'rows']],[1,72]]],[1,'rpx;']]])
Z([a,[3,'sub-nav-row '],[[2,'?:'],[[7],[3,'isSticky']],[1,'sub-nav-sticky-row'],[1,'']]])
Z([[7],[3,'subCategory']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,12]])
Z([3,'onFilterTap'])
Z([3,'sub-nav-filter-item'])
Z([[7],[3,'index']])
Z([a,z[4][1],z[14]])
Z([a,[3,'--border-color: '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedFilterIndex']],[[7],[3,'index']]],[[7],[3,'selectedBorderColor']],[[7],[3,'bgColor']]],[3,'; background: '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedFilterIndex']],[[7],[3,'index']]],[[7],[3,'selectedBgColor']],[[7],[3,'bgColor']]],[3,';']])
Z([3,'sub-nav-filter-icon'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([a,[3,'sub-nav-filter-text '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedFilterIndex']],[[7],[3,'index']]],[1,'sub-nav-selected-text'],[1,'']]])
Z([a,[3,'color: '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedFilterIndex']],[[7],[3,'index']]],[[7],[3,'selectedTextColor']],[[7],[3,'textColor']]],z[16][5]])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_1=true;
var x=['./pages/channel-page/components/sub-category-small/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_1_1()
var oND=_v()
_(r,oND)
if(_oz(z,0,e,s,gg)){oND.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',1,e,s,gg)
var aPD=_n('view')
_rz(z,aPD,'class',2,e,s,gg)
var tQD=_mz(z,'scroll-view',['enableFlex',3,'scrollIntoView',1,'scrollIntoViewAlignment',2,'scrollX',3,'style',4],[],e,s,gg)
var eRD=_n('view')
_rz(z,eRD,'class',8,e,s,gg)
var bSD=_v()
_(eRD,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_v()
_(fWD,hYD)
if(_oz(z,11,oVD,xUD,gg)){hYD.wxVkey=1
var oZD=_mz(z,'view',['bindtap',12,'class',1,'data-index',2,'id',3,'style',4],[],oVD,xUD,gg)
var c1D=_mz(z,'image',['class',17,'src',1],[],oVD,xUD,gg)
_(oZD,c1D)
var o2D=_mz(z,'text',['class',19,'style',1],[],oVD,xUD,gg)
var l3D=_oz(z,21,oVD,xUD,gg)
_(o2D,l3D)
_(oZD,o2D)
_(hYD,oZD)
}
hYD.wxXCkey=1
return fWD
}
bSD.wxXCkey=2
_2z(z,9,oTD,e,s,gg,bSD,'item','index','index')
_(tQD,eRD)
_(aPD,tQD)
_(lOD,aPD)
_(oND,lOD)
}
oND.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/channel-page/components/sub-category-small/index.wxml'] = [$gwx2_XC_1, './pages/channel-page/components/sub-category-small/index.wxml'];else __wxAppCode__['pages/channel-page/components/sub-category-small/index.wxml'] = $gwx2_XC_1( './pages/channel-page/components/sub-category-small/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/channel-page/components/sub-category-small/index.wxss'] = setCssToHead([".",[1],"sub-navigation-wrap{padding-bottom:",[0,12],";padding-top:",[0,16],"}\n.",[1],"sub-nav-wrap-sticky{padding:0}\n.",[1],"sub-navigation{background:#fff;border-radius:",[0,24],";height:auto;margin-left:",[0,24],";overflow:hidden;padding:",[0,10],";width:",[0,702],"}\n.",[1],"sub-nav-row{display:flex;flex-wrap:wrap}\n.",[1],"sub-nav-sticky{border-radius:0;margin:0;padding:0;width:auto}\n.",[1],"sub-nav-sticky-row{display:inline-block;white-space:nowrap}\n.",[1],"sub-nav-filter-item{align-items:center;background:#f9f9fa;border-radius:",[0,28],";display:inline-flex;height:",[0,56],";justify-content:center;margin:",[0,8],";overflow:hidden;padding:0 ",[0,8],";position:relative;text-overflow:ellipsis;white-space:nowrap;width:",[0,155],"}\n.",[1],"sub-nav-filter-item::after{border:1px solid var(--border-color);border-radius:",[0,56],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"sub-nav-sticky-filter-item{flex:0 0 ",[0,155],";flex-grow:1;width:",[0,155],"}\n.",[1],"sub-nav-filter-icon{flex-shrink:0;height:",[0,36],";margin-right:",[0,4],";width:",[0,36],"}\n.",[1],"sub-nav-filter-text{color:#575859;font-family:PingFangSC-Regular;font-size:",[0,24],";height:28px;line-height:",[0,32],";line-height:28px;overflow:hidden;white-space:normal;word-break:break-all}\n.",[1],"sub-nav-selected-text{font-weight:700}\n",],undefined,{path:"./pages/channel-page/components/sub-category-small/index.wxss"});
}