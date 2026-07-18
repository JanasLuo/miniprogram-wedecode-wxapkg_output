var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index',{"usingComponents":{"yoda-component":"./../../component/yoda/yoda"},"navigationBarBackgroundColor":"#eee","navigationBarTextStyle":"black","navigationBarTitleText":"验证中心","backgroundColor":"#fff","backgroundTextStyle":"dark","disableScroll":true});__wxCodeSpace__.addComponentStaticConfig('npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/public',{"usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index",["npm/@mtfe/yoda-static-weapp/yoda_modules/modules/birthday/birthday","npm/@mtfe/yoda-static-weapp/yoda_modules/modules/buying/buying","npm/@mtfe/yoda-static-weapp/yoda_modules/modules/face/face","npm/@mtfe/yoda-static-weapp/yoda_modules/modules/group/group","npm/@mtfe/yoda-static-weapp/yoda_modules/modules/idcard/idcard","npm/@mtfe/yoda-static-weapp/yoda_modules/modules/lbs/lbs","npm/@mtfe/yoda-static-weapp/yoda_modules/modules/names/names","npm/@mtfe/yoda-static-weapp/yoda_modules/modules/password/password","npm/@mtfe/yoda-static-weapp/yoda_modules/modules/sms/sms","npm/@mtfe/yoda-static-weapp/yoda_modules/modules/voice/voice"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19 || [];
function gz$gwx19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_1)return __WXML_GLOBAL__.ops_cached.$gwx19_1
__WXML_GLOBAL__.ops_cached.$gwx19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsbirthday'])
Z([[7],[3,'show']])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_1);return __WXML_GLOBAL__.ops_cached.$gwx19_1
}
function gz$gwx19_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_2)return __WXML_GLOBAL__.ops_cached.$gwx19_2
__WXML_GLOBAL__.ops_cached.$gwx19_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsbuy'])
Z([[7],[3,'show']])
Z([3,'popsbuy yoda_page'])
Z([3,'lbsWrapper'])
Z([3,'true'])
Z(z[4])
Z([a,[3,'height:'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']],[1,'870rpx'],[1,'970rpx']],[3,';']])
Z([3,'bindRadioChange'])
Z([3,'radio-group'])
Z([[7],[3,'items']])
Z([3,'key'])
Z([3,'radios'])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([3,'radio'])
Z([3,'#FFC700'])
Z([[6],[[7],[3,'item']],[3,'dealid']])
Z([3,'image'])
Z([3,'scaleToFill'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_2);return __WXML_GLOBAL__.ops_cached.$gwx19_2
}
function gz$gwx19_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_3)return __WXML_GLOBAL__.ops_cached.$gwx19_3
__WXML_GLOBAL__.ops_cached.$gwx19_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsface'])
Z([[7],[3,'show']])
Z([3,'popsface yoda_page'])
Z([[2,'==='],[[7],[3,'step']],[1,1]])
Z([3,'page_ready step_page'])
Z([3,'ready_phone_back'])
Z([3,'ready_phone_animate'])
Z([[4],[[5],[[5],[[5],[[5],[1,'lefttop']],[1,'leftbottom']],[1,'rightbottom']],[1,'righttop']]])
Z([3,'index'])
Z([a,[3,'ready_border ready_border_'],[[7],[3,'item']]])
Z([a,[[7],[3,'s3plusFaceUrl']],[3,'2fbaeebd80e59fff3110078b1cfae68a306.png']])
Z([3,'ready_face ready_face_show'])
Z([a,z[10][1],[3,'3c76d79adc13d6c2bf63793b46bae27275385.png']])
Z([3,'ready_face'])
Z([a,z[10][1],[3,'fa6966acb49441cfd12e39adb092278f4593.png']])
Z(z[13])
Z([a,z[10][1],[3,'00c86969517de2bab0b6ef192ef8f2203072.png']])
Z([a,z[10][1],[3,'931141d408dd0855a58a8ae24043cebf807.png']])
Z([[2,'||'],[[6],[[7],[3,'data']],[3,'needReadLegalProvision']],[1,false]])
Z([3,'readGuideHandler'])
Z([[7],[3,'isShowProvisionTip']])
Z([[7],[3,'isShowProvision']])
Z([3,'s3_image_hide'])
Z([a,z[10][1],[3,'(0,0,0).png']])
Z(z[22])
Z([a,z[10][1],[3,'(0,0,255).png']])
Z(z[22])
Z([a,z[10][1],[3,'(0,255,0).png']])
Z(z[22])
Z([a,z[10][1],[3,'(0,255,255).png']])
Z(z[22])
Z([a,z[10][1],[3,'(255,0,0).png']])
Z(z[22])
Z([a,z[10][1],[3,'(255,0,255).png']])
Z(z[22])
Z([a,z[10][1],[3,'(255,255,0).png']])
Z(z[22])
Z([a,z[10][1],[3,'(255,255,255).png']])
Z([3,'page_face step_page'])
Z([a,[3,'left:'],[[2,'?:'],[[2,'>'],[[7],[3,'step']],[1,1]],[1,'0'],[1,'999px;']]])
Z([[7],[3,'isYodaCamera']])
Z([3,'cameraError'])
Z([3,'cameraSuccess'])
Z([3,'face_camera'])
Z([3,'front'])
Z([3,'off'])
Z([3,'large'])
Z([3,'normal'])
Z([a,z[39][1],[[2,'?:'],[[2,'&&'],[[2,'<'],[[7],[3,'faceCameraIndex']],[[6],[[7],[3,'faceAction']],[3,'length']]],[[2,'!=='],[[7],[3,'step']],[1,4]]],[1,'50%'],[1,'999px;']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'faceCameraIndex']],[[2,'-'],[1,1]]],[[2,'>='],[[7],[3,'countDown']],[1,0]]])
Z([[2,'&&'],[[2,'<'],[[7],[3,'faceCameraIndex']],[[6],[[7],[3,'faceAction']],[3,'length']]],[[2,'!=='],[[7],[3,'step']],[1,4]]])
Z([[2,'?:'],[[2,'>'],[[7],[3,'step']],[1,3]],[1,'face_loading_fadeout'],[1,'']])
Z([a,[3,'face_loading_round '],[[2,'?:'],[[2,'>='],[[7],[3,'faceCameraIndex']],[[6],[[7],[3,'faceAction']],[3,'length']]],[1,'face_loading_zoomIn'],[1,'']]])
Z([3,'face_loading_head_icon'])
Z([a,z[10][1],[3,'cdbacd00d4ed6b9aa39231392b4187462974.png']])
Z([3,'face_loading_line'])
Z([a,z[10][1],[3,'40c79f062573b2565740c8b9c328bf0d794.png']])
Z([[2,'>='],[[7],[3,'faceCameraIndex']],[[6],[[7],[3,'faceAction']],[3,'length']]])
Z([[2,'>='],[[7],[3,'step']],[1,4]])
Z([a,[3,'result_icon '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'responseData']],[3,'status']],[1,1]],[1,''],[1,'result_icon_wrong']]])
Z([[2,'==='],[[6],[[7],[3,'responseData']],[3,'status']],[1,1]])
Z(z[55])
Z([a,z[10][1],[3,'7a38e66cad99400dd36a607e9934694b809.png']])
Z(z[55])
Z([a,z[10][1],[3,'bca78119d321c36e43305e191022deb0828.png']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_3);return __WXML_GLOBAL__.ops_cached.$gwx19_3
}
function gz$gwx19_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_4)return __WXML_GLOBAL__.ops_cached.$gwx19_4
__WXML_GLOBAL__.ops_cached.$gwx19_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsgroup'])
Z([[7],[3,'show']])
Z([3,'groupWrapper'])
Z([3,'true'])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx19_4);return __WXML_GLOBAL__.ops_cached.$gwx19_4
}
function gz$gwx19_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_5)return __WXML_GLOBAL__.ops_cached.$gwx19_5
__WXML_GLOBAL__.ops_cached.$gwx19_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsidcard'])
Z([[7],[3,'show']])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_5);return __WXML_GLOBAL__.ops_cached.$gwx19_5
}
function gz$gwx19_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_6)return __WXML_GLOBAL__.ops_cached.$gwx19_6
__WXML_GLOBAL__.ops_cached.$gwx19_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popslbs'])
Z([[7],[3,'show']])
Z([3,'popslbs yoda_page'])
Z([3,'lbsWrapper'])
Z([3,'true'])
Z(z[4])
Z([a,[3,'height:'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']],[1,'870rpx'],[1,'970rpx']],[3,';']])
Z([3,'bindRadioChange'])
Z([3,'radio-group'])
Z([[7],[3,'items']])
Z([3,'key'])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([3,'#FFC700'])
Z([[6],[[7],[3,'item']],[3,'geohash']])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_6);return __WXML_GLOBAL__.ops_cached.$gwx19_6
}
function gz$gwx19_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_7)return __WXML_GLOBAL__.ops_cached.$gwx19_7
__WXML_GLOBAL__.ops_cached.$gwx19_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsnames'])
Z([[7],[3,'show']])
Z([3,'popsnames yoda_page'])
Z([a,[3,'background-color:'],[[7],[3,'bgColor']]])
Z([3,'namesInput'])
Z([[7],[3,'isNamesFirst']])
Z([[2,'!'],[[7],[3,'isNamesFirst']]])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_7);return __WXML_GLOBAL__.ops_cached.$gwx19_7
}
function gz$gwx19_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_8)return __WXML_GLOBAL__.ops_cached.$gwx19_8
__WXML_GLOBAL__.ops_cached.$gwx19_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popspassword'])
Z([[7],[3,'show']])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_8);return __WXML_GLOBAL__.ops_cached.$gwx19_8
}
function gz$gwx19_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_9)return __WXML_GLOBAL__.ops_cached.$gwx19_9
__WXML_GLOBAL__.ops_cached.$gwx19_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popssms'])
Z([[7],[3,'show']])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_9);return __WXML_GLOBAL__.ops_cached.$gwx19_9
}
function gz$gwx19_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_10)return __WXML_GLOBAL__.ops_cached.$gwx19_10
__WXML_GLOBAL__.ops_cached.$gwx19_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsvoice'])
Z([[7],[3,'show']])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_10);return __WXML_GLOBAL__.ops_cached.$gwx19_10
}
__WXML_GLOBAL__.ops_set.$gwx19=z;
__WXML_GLOBAL__.ops_init.$gwx19=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/birthday/birthday.wxml','./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/buying/buying.wxml','./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/face/face.wxml','./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/group/group.wxml','./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/idcard/idcard.wxml','./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/lbs/lbs.wxml','./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/names/names.wxml','./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/password/password.wxml','./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/sms/sms.wxml','./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/voice/voice.wxml'];d_[x[0]]={}
d_[x[0]]["popsbirthday"]=function(e,s,r,gg){
var z=gz$gwx19_1()
var b=x[0]+':popsbirthday'
r.wxVkey=b
gg.f=$gdc(f_["./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/birthday/birthday.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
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
var z=gz$gwx19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["popsbuy"]=function(e,s,r,gg){
var z=gz$gwx19_2()
var b=x[1]+':popsbuy'
r.wxVkey=b
gg.f=$gdc(f_["./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/buying/buying.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var fE=_mz(z,'scroll-view',['class',3,'enableBackToTop',1,'scrollY',2,'style',3],[],e,s,gg)
var cF=_mz(z,'radio-group',['bindchange',7,'class',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_n('label')
_rz(z,tM,'class',11,oJ,cI,gg)
var eN=_mz(z,'radio',['checked',12,'class',1,'color',2,'value',3],[],oJ,cI,gg)
_(tM,eN)
var bO=_mz(z,'image',['class',16,'mode',1,'src',2],[],oJ,cI,gg)
_(tM,bO)
_(lK,tM)
return lK
}
hG.wxXCkey=4
_2z(z,9,oH,e,s,gg,hG,'item','index','key')
_(fE,cF)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,19,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx19_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["popsface"]=function(e,s,r,gg){
var z=gz$gwx19_3()
var b=x[2]+':popsface'
r.wxVkey=b
gg.f=$gdc(f_["./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/face/face.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',5,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',6,e,s,gg)
var oJ=_v()
_(cI,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_mz(z,'image',['class',9,'src',1],[],tM,aL,gg)
_(eN,oP)
return eN
}
oJ.wxXCkey=4
_2z(z,7,lK,e,s,gg,oJ,'item','index','index')
var xQ=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(cI,xQ)
var oR=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(cI,oR)
var fS=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(cI,fS)
_(oH,cI)
var cT=_n('image')
_rz(z,cT,'src',17,e,s,gg)
_(oH,cT)
_(fE,oH)
var cF=_v()
_(fE,cF)
if(_oz(z,18,e,s,gg)){cF.wxVkey=1
var hU=_n('checkbox-group')
_rz(z,hU,'bindchange',19,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,20,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
_(cF,hU)
}
var hG=_v()
_(fE,hG)
if(_oz(z,21,e,s,gg)){hG.wxVkey=1
}
var cW=_mz(z,'image',['class',22,'src',1],[],e,s,gg)
_(fE,cW)
var oX=_mz(z,'image',['class',24,'src',1],[],e,s,gg)
_(fE,oX)
var lY=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(fE,lY)
var aZ=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(fE,aZ)
var t1=_mz(z,'image',['class',30,'src',1],[],e,s,gg)
_(fE,t1)
var e2=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(fE,e2)
var b3=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(fE,b3)
var o4=_mz(z,'image',['class',36,'src',1],[],e,s,gg)
_(fE,o4)
cF.wxXCkey=1
hG.wxXCkey=1
_(oD,fE)
}
var x5=_mz(z,'view',['class',38,'style',1],[],e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,40,e,s,gg)){o6.wxVkey=1
var h9=_mz(z,'camera',['binderror',41,'bindinitdone',1,'class',2,'devicePosition',3,'flash',4,'frameSize',5,'mode',6,'style',7],[],e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,49,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
_(o6,h9)
}
var f7=_v()
_(x5,f7)
if(_oz(z,50,e,s,gg)){f7.wxVkey=1
}
var cAB=_n('view')
_rz(z,cAB,'class',51,e,s,gg)
var lCB=_n('view')
_rz(z,lCB,'class',52,e,s,gg)
var aDB=_mz(z,'image',['class',53,'src',1],[],e,s,gg)
_(lCB,aDB)
var tEB=_mz(z,'image',['class',55,'src',1],[],e,s,gg)
_(lCB,tEB)
_(cAB,lCB)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,57,e,s,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
_(x5,cAB)
var c8=_v()
_(x5,c8)
if(_oz(z,58,e,s,gg)){c8.wxVkey=1
var eFB=_n('view')
_rz(z,eFB,'class',59,e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,60,e,s,gg)){bGB.wxVkey=1
var oHB=_mz(z,'image',['class',61,'src',1],[],e,s,gg)
_(bGB,oHB)
}
else{bGB.wxVkey=2
var xIB=_mz(z,'image',['class',63,'src',1],[],e,s,gg)
_(bGB,xIB)
}
bGB.wxXCkey=1
bGB.wxXCkey=3
bGB.wxXCkey=3
_(c8,eFB)
}
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
c8.wxXCkey=3
_(xC,x5)
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx19_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["popsgroup"]=function(e,s,r,gg){
var z=gz$gwx19_4()
var b=x[3]+':popsgroup'
r.wxVkey=b
gg.f=$gdc(f_["./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/group/group.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'scroll-view',['class',2,'enableBackToTop',1,'scrollY',2],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx19_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["popsidcard"]=function(e,s,r,gg){
var z=gz$gwx19_5()
var b=x[4]+':popsidcard'
r.wxVkey=b
gg.f=$gdc(f_["./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/idcard/idcard.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx19_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["popslbs"]=function(e,s,r,gg){
var z=gz$gwx19_6()
var b=x[5]+':popslbs'
r.wxVkey=b
gg.f=$gdc(f_["./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/lbs/lbs.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var fE=_mz(z,'scroll-view',['class',3,'enableBackToTop',1,'scrollY',2,'style',3],[],e,s,gg)
var cF=_mz(z,'radio-group',['bindchange',7,'class',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_mz(z,'radio',['checked',11,'color',1,'value',2],[],oJ,cI,gg)
_(lK,tM)
return lK
}
hG.wxXCkey=4
_2z(z,9,oH,e,s,gg,hG,'item','index','key')
_(fE,cF)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,14,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx19_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["popsnames"]=function(e,s,r,gg){
var z=gz$gwx19_7()
var b=x[6]+':popsnames'
r.wxVkey=b
gg.f=$gdc(f_["./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/names/names.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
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
var m6=function(e,s,r,gg){
var z=gz$gwx19_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
d_[x[7]]["popspassword"]=function(e,s,r,gg){
var z=gz$gwx19_8()
var b=x[7]+':popspassword'
r.wxVkey=b
gg.f=$gdc(f_["./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/password/password.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx19_8()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["popssms"]=function(e,s,r,gg){
var z=gz$gwx19_9()
var b=x[8]+':popssms'
r.wxVkey=b
gg.f=$gdc(f_["./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/sms/sms.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx19_9()
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["popsvoice"]=function(e,s,r,gg){
var z=gz$gwx19_10()
var b=x[9]+':popsvoice'
r.wxVkey=b
gg.f=$gdc(f_["./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/voice/voice.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx19_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/birthday/birthday.wxml'] = [$gwx19, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/birthday/birthday.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/birthday/birthday.wxml'] = $gwx19( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/birthday/birthday.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/buying/buying.wxml'] = [$gwx19, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/buying/buying.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/buying/buying.wxml'] = $gwx19( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/buying/buying.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/face/face.wxml'] = [$gwx19, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/face/face.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/face/face.wxml'] = $gwx19( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/face/face.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/group/group.wxml'] = [$gwx19, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/group/group.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/group/group.wxml'] = $gwx19( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/group/group.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/idcard/idcard.wxml'] = [$gwx19, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/idcard/idcard.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/idcard/idcard.wxml'] = $gwx19( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/idcard/idcard.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/lbs/lbs.wxml'] = [$gwx19, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/lbs/lbs.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/lbs/lbs.wxml'] = $gwx19( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/lbs/lbs.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/names/names.wxml'] = [$gwx19, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/names/names.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/names/names.wxml'] = $gwx19( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/names/names.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/password/password.wxml'] = [$gwx19, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/password/password.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/password/password.wxml'] = $gwx19( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/password/password.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/sms/sms.wxml'] = [$gwx19, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/sms/sms.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/sms/sms.wxml'] = $gwx19( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/sms/sms.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/voice/voice.wxml'] = [$gwx19, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/voice/voice.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/voice/voice.wxml'] = $gwx19( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/voice/voice.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/birthday/birthday.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../mt-weapp-api/dist/index.js").wx;Object.defineProperty(exports,"__esModule",{value:!0});var a,i=require("../../utils/api.js"),e=(a=i)&&a.__esModule?a:{default:a},n=new e.default,r={data:{birthdayInfo:{}},initBirthdaySDK:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=t.data,i=void 0===a?{}:a,e=t.success,n=t.fail;this.callBackSuccess=e,this.callBackFail=n,this.setData({birthdayInfo:{data:i,disabled:!0,show:!0,opacity:.5,isSend:!1,mainTitle:i.mainTitle||"为了您的账号安全，请先完成以下验证",subTitle:i.subTitle||"请输入您账号实名身份证上8位生日",inputPlaceholder:i.inputPlaceholder||"请输入8位生日号码，如19900101",buttonValue:i.buttonValue||"验证"}}),this.getBirthdayInfo()},getBirthdayInfo:function(){var t=this,a=this.data,i=a.birthdayInfo,e=a.birthdayInfo.data,r=e.request_code,d=e.action,s=e.type;i.birthdayInput="";var o=this;n.sendInfo({request_code:r,type:s,action:d}).then((function(a){var e=a.status,n=a.data,r=a.error;if(1===e){i.isSend=!0,i.opacity=.5;var d=n.prompt;d&&d.customHint&&d.customHint.operationHint&&(i.mainTitle=d.customHint.operationHint)}else t.showAlert(r.message),t.handleError(r);o.setData({birthdayInfo:i})}))},bindBirthdaySwitch:function(){var a=this,i=this.data,r=i.birthdayInfo,d=i.birthdayInfo,s=d.isSend,o=d.birthdayInput,h=d.opacity,l=d.data,u=l.action,c=l.request_code,f=l.type,y=l.options,b=l.listIndex;if(s&&1===h){r.disabled=!0,this.setData({birthdayInfo:r}),t.showLoading({title:"验证中...",mask:!0});var p=e.default.encrypt(c,o);n.verify({request_code:c,type:f,action:u,options:{birthday:p,listIndex:b}}).then((function(i){t.hideLoading();var e=i.status,d=i.error,s=i.data;if(1===e){if(r.disabled=!1,r.show=!1,n.nextVerify(b,s.nextVerifyMethodId))return;a.setData({birthdayInfo:r}),n.successCallback(s.request_code,s.response_code,y,a)}else a.showAlert(d.message),a.handleError(d)}))}},handleError:function(t){var a=this.data.birthdayInfo.data.options;n.errorCallback(t,a,this.getBirthdayInfo,this)},bindbirthdayInput:function(t){var a=this.data.birthdayInfo,i=t.detail.value;a.birthdayInput=i;var e=.5,n=!0;8===i.length&&(e=1,n=!1),a.opacity=e,a.disabled=n,this.setData({birthdayInfo:a})},changeVerify:function(){var t=this.data.birthdayInfo.data;n.changeVerify(t)}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'npm/@mtfe/yoda-static-weapp/yoda_modules/modules/birthday/birthday.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/buying/buying.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-weapp-api/dist/index.js").wx;Object.defineProperty(exports,"__esModule",{value:!0});var t,a=require("../../utils/api.js"),i=new((t=a)&&t.__esModule?t:{default:t}).default,n={data:{buyingInfo:{}},initBuyingSDK:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.data,a=e.success,i=e.fail;this.callBackSuccess=a,this.callBackFail=i,this.setData({buyingInfo:{data:t,show:!0,opacity:.5,verifyDisa:!0,purchaseddeal:[],verifyButText:t.verifyButText||"验证",changeText:t.changeText||"换一换",canRefresh:!0}}),this.getBuyInfo()},bindChange:function(){this.getBuyInfo()},getBuyInfo:function(){var e=this,t=this.data,a=t.buyingInfo,n=t.buyingInfo.data,r=n.request_code,o=n.action,s=n.type;i.sendInfo({request_code:r,type:s,action:o}).then((function(t){var i=t.status,n=t.data,r=t.error;if(1===i){var o=n.prompt,s=o.customHint,u=o.purchaseddeal,d=u.items,c=u.canRefresh,f=!0,l=!1,h=void 0;try{for(var y,g=d[Symbol.iterator]();!(f=(y=g.next()).done);f=!0){var p=y.value;p.couponTitle=p.couponTitle.length>25?p.couponTitle.substring(0,24)+"...":p.couponTitle,p.checked=!1}}catch(e){l=!0,h=e}finally{try{!f&&g.return&&g.return()}finally{if(l)throw h}}a.items=d,a.hint=s.operationHint||"为了您的账号安全，请在下方选出您购买过的项目（单选）",a.opacity=.5,a.verifyDisa=!0,a.canRefresh=Boolean(c),e.setData({buyingInfo:a})}else e.showAlert(r.message),e.handleError(r)}))},bindVerify:function(){var t=this,a=this.data,n=a.buyingInfo,r=a.buyingInfo,o=r.purchaseddeal,s=r.data,u=s.action,d=s.request_code,c=s.type,f=s.options,l=s.listIndex;this.data.buyingInfo.verifyDisa=!0,this.setData(this.data),e.showLoading({title:"验证中...",mask:!0}),i.verify({request_code:d,type:c,action:u,options:{purchaseddeal:JSON.stringify(o),listIndex:l}}).then((function(a){e.hideLoading(),t.data.buyingInfo.verifyDisa=!1,t.setData(t.data);var r=a.status,o=a.data,s=a.error;if(1===r){if(n.show=!1,i.nextVerify(l,o.nextVerifyMethodId))return;t.setData({buyingInfo:n}),i.successCallback(o.request_code,o.response_code,f,t)}else t.showAlert(s.message),t.handleError(s)}))},bindRadioChange:function(e){var t=e.detail.value,a=this.data.buyingInfo;a.purchaseddeal[0]=t,a.opacity=1,a.verifyDisa=!1;var i=!0,n=!1,r=void 0;try{for(var o,s=a.items[Symbol.iterator]();!(i=(o=s.next()).done);i=!0){var u=o.value;u.dealid===Number(t)?u.checked=!0:u.checked=!1}}catch(e){n=!0,r=e}finally{try{!i&&s.return&&s.return()}finally{if(n)throw r}}this.setData({buyingInfo:a})},handleError:function(e){var t=this.data.buyingInfo.data.options;i.errorCallback(e,t,this.getBuyInfo,this)},changeVerify:function(){var e=this.data.buyingInfo.data;i.changeVerify(e)},onPullDownRefresh:function(){e.stopPullDownRefresh()}};exports.default=n;
},{isPage:false,isComponent:false,currentFile:'npm/@mtfe/yoda-static-weapp/yoda_modules/modules/buying/buying.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/face/face.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-weapp-api/dist/index.js").wx;function t(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var a=require("../../utils/union.js"),o=t(require("../../utils/api.js")),s=t(require("../../utils/yodaOwl.js")).default.getInstance(),n=new o.default,r={data:{},initFaceSDK:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=t.data,o=t.success,s=t.fail,n=this;this.callBackSuccess=o,this.callBackFail=s;var r={data:a,show:!0,isYodaCamera:!1,isWxCamera:!0,step:1,faceAction:[],faceCameraIndex:-1,faceUrl:"https://s3plus.meituan.net/yoda-resources/face/(0,0,0).png",s3:{},countDown:3,faceUploadList:[],faceUploadPromise:[],responseData:{},provision:"<<人脸识别服务通用规则>>",isCheck:!1,isShowProvision:!1,isShowProvisionTip:!1,resultButton:"继续",canResultButton:!0,retryList:[121079,121084,121086,121097,121100,121101,121102,121042,121110,130003],s3plusFaceUrl:"https://s3plus.meituan.net/yoda-resources/face/"};n.setData({faceInfo:r}),!!e.mtShare&&e.getRiskControlFingerprint({success:function(e){var t=e.fingerprint;r.fp=t,n.setData({faceInfo:r})}}),this.setCamareOpen(!0)},setCamareOpen:function(t){var a=this,o=this.data.faceInfo;e.getSetting({success:function(n){n.authSetting["scope.camera"]?(o.ctx=e.createCameraContext({_mt:{sceneToken:"jcyf-620357e5220a4373"}}),o.isYodaCamera=!0,o.isWxCamera=!1,a.setData({faceInfo:o}),t||a.getFaceInfo()):e.authorize({_mt:{sceneToken:"jcyf-620357e5220a4373"},scope:"scope.camera",fail:function(t){e.showModal({title:"提示",content:"若点击不授权，将无法完成人脸验证",cancelText:"不授权",cancelColor:"#999",confirmText:"授权",confirmColor:"#f94218",success:function(t){t.confirm?e.openSetting({success:function(){o.isWxCamera=!1,a.setData({faceInfo:o})}}):(o.step=4,o.resultButton="我知道了",o.responseData={status:0,error:{message:"获取摄像头权限失败",code:122001}},a.setData({faceInfo:o}))}}),s.pushError({secCategory:"wx.authorize fail",content:t.errMsg})}})},fail:function(e){s.pushError({secCategory:"wx.getSetting fail",content:e.errMsg||e})}})},cameraSuccess:function(){var e=this.data.faceInfo;e.isWxCamera=!1,this.setData({faceInfo:e})},cameraError:function(t){var a=this.data.faceInfo;a.isWxCamera=!0,this.setData({faceInfo:a}),e.showModal({title:"提示",showCancel:!1,content:"微信获取相关权限缺失，不可使用",confirmText:"确定",confirmColor:"#f94218",success:function(e){console.log(e)}}),s.pushError({secCategory:"cameraError fail",content:t.errMsg||t})},readGuideHandler:function(e){var t=this.data.faceInfo;e.detail.value.length>0?t.isCheck=!0:t.isCheck=!1,this.setData({faceInfo:t})},showProvision:function(){var e=this.data.faceInfo;e.isShowProvision=!0,this.setData({faceInfo:e})},hideProvision:function(){var e=this.data.faceInfo;e.isShowProvision=!1,this.setData({faceInfo:e})},onImageSuccess:function(e){console.log("imageSuccess:",e.detail)},onJumpProvision:function(){e.navigateTo({url:"./public?type=face",fail:function(e){s.pushError({secCategory:"onJumpProvision跳转到新页面失败",content:e.errMsg})}})},getFaceInfo:function(){var t=this,o=this.data,s=o.faceInfo,r=o.faceInfo,c=r.data,i=c.request_code,f=c.action,u=c.type,l=c.options,d=c.needReadLegalProvision,h=c.showResultPage,p=c.listIndex,m=r.retryList,g=r.isYodaCamera;if(!r.isCheck&&d)return s.isShowProvisionTip=!0,setTimeout((function(){s.isShowProvisionTip=!1,t.setData({faceInfo:s})}),3e3),void this.setData({faceInfo:s});var I=this;if(g){e.showLoading({title:"信息获取...",mask:!0});var C={request_code:i,type:u,action:f};d&&(C.options={readLegalProvision:1}),n.sendInfo(C).then((function(o){e.hideLoading({fail:function(){}});var n=o.status,r=o.data,c=o.error;"boolean"==typeof h&&!1===h&&0===n&&c&&-1===m.indexOf(c.code)?t.closeResultPage({status:n,listIndex:p,options:l,requestCode:i,responseCode:r.response_code,nextVerifyMethodId:r.nextVerifyMethodId,error:c}):1===n?(s.canResultButton=!0,s.faceAction=r.prompt.faceAction,s.faceAction.unshift({color:"(0,0,0)"}),s.s3=JSON.parse(a.common.otiak(r.prompt.s3,i)),s.step=2,I.setData({faceInfo:s}),I.faceCameraTimeOut()):(s.step=4,s.canResultButton=!0,s.resultButton=-1!==m.indexOf(c.code)?"再试一次":"我知道了",s.responseData={status:0,error:c},I.setData({faceInfo:s}))})).catch((function(){n.catchCallback("获取数据异常",0,l)}))}else I.setCamareOpen()},faceCameraTimeOut:function(){var t=this,a=this.data.faceInfo,o=setInterval((function(){var e=a.countDown;a.countDown=e-1,t.setData({faceInfo:a}),a.countDown<=0&&clearInterval(o)}),700);setTimeout((function(){e.getScreenBrightness({success:function(a){e.setScreenBrightness({value:1}),t.faceCameraStart(a.value)},fail:function(e){s.pushError({secCategory:"wx.getScreenBrightness faill",content:e.errMsg})}})}),3e3)},faceCameraStart:function(t){var a=this,o=this.data.faceInfo,s=o.faceCameraIndex;o.faceCameraIndex=s+1,o.faceAction[o.faceCameraIndex]&&o.faceAction[o.faceCameraIndex].color?o.faceUrl=""+o.s3plusFaceUrl+o.faceAction[s+1].color+".png":o.faceUrl=o.s3plusFaceUrl+"(0,0,0).png",this.setData({faceInfo:o}),o.faceCameraIndex<o.faceAction.length?setTimeout((function(){a.faceTackCamera(t)}),500):(e.setScreenBrightness({value:t}),this.faceLoading())},faceTackCamera:function(t){var o=this,n=o.data,r=n.faceInfo,c=n.faceInfo.data.request_code;r.ctx.takePhoto({_mt:{sceneToken:"jcyf-620357e5220a4373"},quality:"high",success:function(s){if(s.tempImagePath){var n=e.getFileSystemManager({_mt:{sceneToken:"jcyf-d07c5c9a426edd09"}}).readFileSync(s.tempImagePath,"base64"),i=a.common.kaito(n,c);o.faceCameraUpload(i,t)}else r.step=4,r.resultButton="我知道了",r.responseData={status:0,error:{message:"加载失败，微信分身不支持当前验证，请切换到到微信主程序后重试",code:130004}},o.setData({faceInfo:r})},fail:function(e){r.step=1,r.faceCameraIndex=-1,r.faceCameraNumber=4,o.setData({faceInfo:r}),s.pushError({secCategory:"wx.takePhoto faill",content:e.errMsg})}})},faceCameraUpload:function(t,a){var o=this,n=this.data,r=n.faceInfo,c=n.faceInfo,i=c.s3,f=c.faceUploadList,u=this.getFileName();if(u){var l={AWSAccessKeyId:i.accessid,policy:i.policy,signature:i.signature,key:i.dir+u},d=e.getFileSystemManager({_mt:{sceneToken:"jcyf-d07c5c9a426edd09"}}),h=e.env.USER_DATA_PATH+"/tmp_base64src.facePicture";d.writeFile({_mt:{sceneToken:"jcyf-d07c5c9a426edd09"},filePath:h,data:t,encoding:"utf8",success:function(){f.push(u),r.faceUploadPromise.push(o.uploadPromise(i.url,h,l)),o.faceCameraStart(a),o.setData({faceInfo:r})},fail:function(e){r.step=4,r.resultButton="我知道了",r.responseData={status:0,error:{message:"文件操作失败",code:99999}},o.setData({faceInfo:r}),s.pushError({secCategory:"fsm.writeFile faill",content:e.errMsg,tags:{filePath:h,tempImagePath:t}})}})}},uploadPromise:function(t,a,o){return new Promise((function(n,r){e.uploadFile({url:t,filePath:a,name:"file",formData:o,success:function(e){e.statusCode<300?n():r()},fail:function(e){s.pushError({secCategory:"wx.uploadFile faill",content:e.errMsg,tags:{url:t,filePath:a,formData:o}}),r()}})})).catch((function(e){throw s.pushError({secCategory:"face new Promise faill",content:e.errMsg||e,tags:{url:t,filePath:a,formData:o}}),e}))},faceLoading:function(){var e=this,t=this.data.faceInfo,a=this;t.step=3,this.setData({faceInfo:t}),setTimeout((function(){3===t.step&&(t.step=4,t.resultButton="我知道了",t.responseData={status:0,error:{message:"未知异常",code:99999}},a.setData({faceInfo:t}))}),3e4),Promise.all(t.faceUploadPromise).then((function(){e.bindVerify()})).catch((function(e){t.step=4,t.resultButton="再试一次",t.responseData={status:0,error:{message:"数据上传失败",code:130003}},t.faceUploadPromise.splice(0),a.setData({faceInfo:t}),s.pushError({secCategory:"Promise.all faill",content:e.errMsg})}))},bindVerify:function(){var e=this,t=this.data,o=t.faceInfo,s=t.faceInfo,r=s.faceUploadList,c=s.fp,i=s.data,f=i.action,u=i.request_code,l=i.type,d=i.listIndex,h=i.showResultPage,p=i.options,m=s.retryList;o.step=4;var g=a.common.kaito(JSON.stringify(r),u);n.verify({request_code:u,type:l,action:f,options:{face:g,fingerprint:c,listIndex:d}}).then((function(t){var a=t.status,s=t.error,n=t.data;if("boolean"==typeof h&&!1===h&&(1===a||s&&-1===m.indexOf(s.code))){var r=n&&n.response_code||"",c=n&&n.nextVerifyMethodId||"";e.closeResultPage({status:a,listIndex:d,options:p,responseCode:r,error:s,requestCode:u,nextVerifyMethodId:c})}else o.responseData=t,o.faceUploadPromise.splice(0),o.resultButton="继续",0===a&&(o.resultButton=-1!==m.indexOf(s.code)?"再试一次":"我知道了"),e.setData({faceInfo:o})})).catch((function(){o.responseData={status:0,error:{message:"验证请求异常",code:99999}},e.setData({faceInfo:o})}))},getFileName:function(){var e=this.data.faceInfo,t=e.faceAction,a=e.faceCameraIndex,o=Date.parse(new Date)/1e3;if(t[a]&&t[a].color){var s=t[a].color.slice(1,-1).split(",");return"v_1_hw_1024_768_cv_"+s[0]+"_"+s[1]+"_"+s[2]+"_ts_"+o+"_tp_jpg"}return null},resultButtonHandler:function(){var e=this.data,t=e.faceInfo,a=e.faceInfo,o=a.responseData,s=a.data,r=s.options,c=s.listIndex,i=o;if(1===o.status){if(t.show=!1,n.nextVerify(c,i.nextVerifyMethodId))return;this.setData({faceInfo:t}),n.successCallback(i.data.request_code,i.data.response_code,r)}else this.handleError(i.error)},closeResultPage:function(e){var t=e.status,a=e.listIndex,o=e.options,s=e.requestCode,r=e.responseCode,c=e.nextVerifyMethodId,i=e.error;if(1===t){if(n.nextVerify(a,c))return;n.successCallback(s,r,o)}else{var f=i.code,u=i.message;n.failCallback(f,u,o)}},changeVerify:function(){var e=this.data.faceInfo.data;n.changeVerify(e)},handleError:function(e){var t=this.data,a=t.faceInfo,o=t.faceInfo,s=o.data.options,r=o.retryList;o.canResultButton&&(a.canResultButton=!1,-1!==r.indexOf(e.code)&&(a.faceAction=[],a.faceCameraIndex=-1,a.faceUploadList=[],a.countDown=3),this.setData({faceInfo:a}),e&&-1===r.indexOf(e.code)?n.errorCallback(e,s,this.getFaceInfo,this,"face"):this.getFaceInfo())},onPullDownRefresh:function(){e.stopPullDownRefresh()}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'npm/@mtfe/yoda-static-weapp/yoda_modules/modules/face/face.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/group/group.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t=require("../../utils/api.js"),r=(e=t)&&e.__esModule?e:{default:e},i=require("../../utils/config.js"),o=new r.default,s={data:{groupInfo:{}},initGroupSDK:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.data,r={};Object.keys(t.riskNameGroup).forEach((function(e){r[e]=JSON.parse(t.riskNameGroup[e])})),this.setData({groupInfo:{data:t,show:!0,modules:r}})},groupHandle:function(e){var t=this.data.groupInfo.data;t.listIndex=e.target.dataset.index;var r=t.riskGroup[t.listIndex||0][0];t.riskGroup[t.listIndex].forEach((function(e){i.modules[e]||(r=-2)})),-2===r?this.toPageVerify({requestCode:t.request_code,env:t.env,listIndex:t.listIndex}):o.nextVerify(t.listIndex,r)},toPageVerify:function(e){var t=e.requestCode,r=e.env,i=e.listIndex;o.toWebView({requestCode:t,env:r,listIndex:i})}};exports.default=s;
},{isPage:false,isComponent:false,currentFile:'npm/@mtfe/yoda-static-weapp/yoda_modules/modules/group/group.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/lbs/lbs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../mt-weapp-api/dist/index.js").wx;Object.defineProperty(exports,"__esModule",{value:!0});var e,a=require("../../utils/api.js"),s=new((e=a)&&e.__esModule?e:{default:e}).default,o={data:{lbsInfo:{}},initLbsSDK:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.data,a=t.success,s=t.fail;this.callBackSuccess=a,this.callBackFail=s,this.setData({lbsInfo:{data:e,show:!0,opacity:.5,verifyDisa:!0,geolocation:[],verifyButText:e.verifyButText||"验证",changeText:e.changeText||"换一换",canRefresh:!0}}),this.getLbsInfo()},getLbsInfo:function(){var t=this,e=this.data,a=e.lbsInfo,o=e.lbsInfo.data,i=o.request_code,n=o.action,r=o.type;s.sendInfo({request_code:i,type:r,action:n}).then((function(e){var s=e.status,o=e.data,i=e.error;if(1===s){var n=o.prompt,r=n.customHint,l=n.geolocation,f=l.items,c=l.canRefresh,d=!0,h=!1,u=void 0;try{for(var y,b=f[Symbol.iterator]();!(d=(y=b.next()).done);d=!0)y.value.checked=!1}catch(t){h=!0,u=t}finally{try{!d&&b.return&&b.return()}finally{if(h)throw u}}a.items=f,a.hint=r.operationHint||"为了您的账号安全，请在下方选出与您相关的地点（单选）",a.opacity=.5,a.verifyDisa=!0,a.canRefresh=Boolean(c),t.setData({lbsInfo:a})}else t.showAlert(i.message),t.handleLbsError(i)}))},bindChange:function(){this.getLbsInfo()},bindVerify:function(){var e=this,a=this.data,o=a.lbsInfo,i=a.lbsInfo,n=i.geolocation,r=i.data,l=r.action,f=r.request_code,c=r.type,d=r.options,h=r.listIndex;this.data.lbsInfo.verifyDisa=!0,this.setData(this.data),t.showLoading({title:"验证中...",content:"验证中...",mask:!0}),s.verify({request_code:f,type:c,action:l,options:{geolocation:JSON.stringify(n),listIndex:h}}).then((function(a){t.hideLoading(),e.data.lbsInfo.verifyDisa=!1,e.setData(e.data);var i=a.status,n=a.data,r=a.error;if(1===i){if(o.show=!1,s.nextVerify(h,n.nextVerifyMethodId))return;e.setData({lbsInfo:o}),s.successCallback(n.request_code,n.response_code,d,e)}else e.showAlert(r.message),e.handleLbsError(r)}))},bindRadioChange:function(t){var e=t.detail.value,a=this.data.lbsInfo;a.geolocation[0]=e,a.opacity=1,a.verifyDisa=!1;var s=!0,o=!1,i=void 0;try{for(var n,r=a.items[Symbol.iterator]();!(s=(n=r.next()).done);s=!0){var l=n.value;l.geohash===e?l.checked=!0:l.checked=!1}}catch(t){o=!0,i=t}finally{try{!s&&r.return&&r.return()}finally{if(o)throw i}}this.setData({lbsInfo:a})},handleLbsError:function(t){var e=this.data.lbsInfo.data.options;s.errorCallback(t,e,this.getLbsInfo,this)},changeVerify:function(){var t=this.data.lbsInfo.data;s.changeVerify(t)},onPullDownRefresh:function(){t.stopPullDownRefresh()}};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'npm/@mtfe/yoda-static-weapp/yoda_modules/modules/lbs/lbs.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/names/names.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-weapp-api/dist/index.js").wx;Object.defineProperty(exports,"__esModule",{value:!0});var t,a=require("../../utils/api.js"),n=(t=a)&&t.__esModule?t:{default:t},s=new n.default,i={data:{namesInfo:{}},initNamesSDK:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.data,a=e.success,n=e.fail;this.callBackSuccess=a,this.callBackFail=n,this.setData({namesInfo:{disabled:!0,data:t,show:!0,opacity:.5,isSend:!1,namesInput:"",mobilePlaceholder:t.mobilePlaceholder||"手机号",codePlaceholder:t.codePlaceholder||"验证码",mainTitle:t.mainTitle||"",subTitle:t.subTitle||"为了您的账号安全，请补全以下信息",buttonValue:t.buttonValue||"验证"}}),this.getNamesInfo()},getNamesInfo:function(){var e=this,t=this.data,a=t.namesInfo,n=t.namesInfo.data,i=n.request_code,o=n.action,r=n.type,d=this;a.namesInput="",s.sendInfo({request_code:i,type:r,action:o}).then((function(t){var n=t.status,s=t.data,i=t.error;if(1===n){var o=s.prompt.name,r="*"!==o[0],l=o.replace(/\*/g,"").length,c=r?0:o.length-l,f=r?l:o.length;a.namesClear=o.substring(c,f),a.namesEncryptLen=o.length-l,a.isNamesFirst=r,a.namesMessage=s.prompt.message||"当前美团账号绑定的银行卡持卡人姓名",a.isSend=!0,a.fontSize=o.length<=10?50:40,a.fontSize=o.length>15?32:a.fontSize,a.opacity=.5;var m=s.prompt.customHint||{};m&&m.operationHint&&(a.mainTitle=m.operationHint),m&&m.infoHint&&(a.subTitle=m.infoHint)}else e.showAlert(i.message),e.handleError(i);d.setData({namesInfo:a})}))},bindNamesSwitch:function(){var t=this,a=this.data,i=a.namesInfo,o=void 0===i?{}:i,r=a.namesInfo,d=r.isNamesFirst,l=r.namesClear,c=r.namesInput,f=r.isSend,m=r.opacity,u=r.data,h=u.action,p=u.request_code,I=u.type,g=u.options,v=u.listIndex,b=d?l+c:c+l;if(f&&1===m){var y=this.data;y.namesInfo.disabled=!0,this.setData(y),e.showLoading({title:"验证中...",mask:!0}),s.verify({request_code:p,type:I,action:h,options:{filledName:n.default.encrypt(p,b),listIndex:v}}).then((function(a){(y=t.data).namesInfo.disabled=!1,t.setData(y),e.hideLoading();var n=a.status,i=a.error,r=a.data;if(1===n){if(o.show=!1,s.nextVerify(v,r.nextVerifyMethodId))return;t.setData({namesInfo:o}),s.successCallback(r.request_code,r.response_code,g,t)}else t.showAlert(i.message),t.handleError(i)}))}},handleError:function(e){var t=this.data.namesInfo.data.options;s.errorCallback(e,t,this.getNamesInfo,this)},bindNamesInput:function(e){var t=this.data.namesInfo,a=e.detail.value,n=.5,s=!0;a.length===t.namesEncryptLen&&(n=1,s=!1),t.namesInput=a,t.opacity=n,t.disabled=s,this.setData({namesInfo:t})},changeVerify:function(){var e=this.data.namesInfo.data;s.changeVerify(e)}};exports.default=i;
},{isPage:false,isComponent:false,currentFile:'npm/@mtfe/yoda-static-weapp/yoda_modules/modules/names/names.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/password/password.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../mt-weapp-api/dist/index.js").wx;Object.defineProperty(exports,"__esModule",{value:!0});var t,s=require("../../utils/api.js"),e=(t=s)&&t.__esModule?t:{default:t},o=new e.default,i={data:{passwordInfo:{}},initPasswordSDK:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=a.data,s=void 0===t?{}:t,e=a.success,o=a.fail;this.callBackSuccess=e,this.callBackFail=o,this.setData({passwordInfo:{data:s,disabled:!0,show:!0,opacity:.5,isSend:!1,mainTitle:s.mainTitle||"为了您的账号安全，请先完成以下验证",subTitle:s.subTitle||"请输入您当前美团账号的支付密码",inputPlaceholder:s.inputPlaceholder||"请输入6位数字支付密码",buttonValue:s.buttonValue||"验证"}}),this.getPasswordInfo()},getPasswordInfo:function(){var a=this,t=this.data,s=t.passwordInfo,e=t.passwordInfo.data,i=e.request_code,n=e.action,r=e.type;s.passwordInput="";var d=this;o.sendInfo({request_code:i,type:r,action:n}).then((function(t){var e=t.status,o=t.data,i=t.error;if(1===e){s.isSend=!0,s.opacity=.5;var n=o.prompt.customHint||{};n&&n.operationHint&&(s.mainTitle=n.operationHint),n&&n.infoHint&&(s.subTitle=n.infoHint)}else a.showAlert(i.message),a.handleError(i);d.setData({passwordInfo:s})}))},bindPasswordSwitch:function(){var t=this,s=this.data,i=s.passwordInfo,n=void 0===i?{}:i,r=s.passwordInfo,d=r.isSend,p=r.passwordInput,l=r.opacity,u=r.data,c=u.action,f=u.request_code,h=u.type,w=u.options,I=u.listIndex;if(d&&1===l){var v=this.data;v.passwordInfo.disabled=!0,this.setData(v),a.showLoading({title:"验证中...",mask:!0}),o.verify({request_code:f,type:h,action:c,options:{payhash:e.default.encrypt(f,p),listIndex:I}}).then((function(s){(v=t.data).passwordInfo.disabled=!1,t.setData(v),a.hideLoading();var e=s.status,i=s.error,r=s.data;if(1===e){if(n.show=!1,o.nextVerify(I,r.nextVerifyMethodId))return;t.setData({passwordInfo:n}),o.successCallback(r.request_code,r.response_code,w,t)}else t.showAlert(i.message),t.handleError(i)}))}},handleError:function(a){var t=this.data.passwordInfo.data.options;o.errorCallback(a,t,this.getPasswordInfo,this)},bindpasswordInput:function(a){var t=this.data.passwordInfo,s=a.detail.value;t.passwordInput=s;var e=.5,o=!0;6===s.length&&(e=1,o=!1),t.opacity=e,t.disabled=o,this.setData({passwordInfo:t})},changeVerify:function(){var a=this.data.passwordInfo.data;o.changeVerify(a)}};exports.default=i;
},{isPage:false,isComponent:false,currentFile:'npm/@mtfe/yoda-static-weapp/yoda_modules/modules/password/password.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/sms/sms.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-weapp-api/dist/index.js").wx;Object.defineProperty(exports,"__esModule",{value:!0});var s,t=require("../../utils/api.js"),a=(s=t)&&s.__esModule?s:{default:s},i=new a.default,o={data:{smsInfo:{}},initSmsSDK:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},s=e.data,t=e.success,a=e.fail;this.callBackSuccess=t,this.callBackFail=a;var i=s.mobile,o="";i&&(o=i.substring(0,3).split("").join(",")+",五个星,"+i.substring(8,11).split("").join(",")),this.setData({smsInfo:{data:s,isMobile:i,isSend:!1,show:!0,mobileLable:s.mobileLable||"手机号",verifyCodeLable:s.verifyCodeLable||"验证码",mobileAria:o,smscode:"",opacity:.5,sendSmsDisa:!s.mobile,verifyDisa:!0,buttonValue:s.buttonValue||"验证"}}),"true"===s.autoSend&&this.tapSeedSmS()},tapSeedSmS:function(){var s=this,t=this,a=this.data,o=a.smsInfo,n=a.smsInfo,r=n.isMobile,d=n.data,l=d.action,c=d.request_code,f=d.type,u=o.mobile;!!e.mtShare&&e.getRiskControlFingerprint({success:function(e){var t=e.fingerprint;o.fp=t,s.setData({smsInfo:o})}}),r&&(u=""),e.showLoading({title:"发送中...",content:"发送中...",mask:!0}),i.sendInfo({request_code:c,type:f,action:l,options:{mobile:u,moduleEnable:!0}}).then((function(a){e.hideLoading();var i=a.status,n=a.error;1===i?(e.showToast({title:"已发送短信",content:"已发送短信"}),s.showAlert("已发送短信"),t.showWaitModal(),o.isSend=!0):(s.showAlert(n.message),t.smsHandleError(n)),t.setData({smsInfo:o})}))},bindSmsVerify:function(){var s=this,t=this,a=this.data,o=a.smsInfo,n=a.smsInfo,r=n.isMobile,d=n.isSend,l=n.smscode,c=n.opacity,f=n.fp,u=n.data,m=u.action,h=u.request_code,p=u.type,v=u.options,b=u.listIndex,I=r?"":o.mobile;d&&1===c&&(e.showLoading({title:"验证中...",content:"验证中...",mask:!0}),i.verify({request_code:h,type:p,action:m,options:{smscode:l,mobile:I,listIndex:b,fingerprint:f}}).then((function(a){e.hideLoading();var n=a.status,r=a.data,d=a.error;if(1===n){if(o.show=!1,i.nextVerify(b,a.data&&a.data.nextVerifyMethodId))return;i.successCallback(r.request_code,r&&r.response_code,v,s)}else s.showAlert(d.message),t.smsHandleError(d)})))},smsHandleError:function(s){var t=this,o=this.data.smsInfo.data.options,n=this.options.env;-1!==[121153,121169,121148].indexOf(s.code)?e.navigateTo({url:"./public?requestCode="+s.request_code+"&env="+n,events:{someEvent:function(e){e&&1===e.status?t.tapSeedSmS():t.errorExit()},backEvent:function(){t.errorExit()}},fail:function(e){a.default.owlError("请求public页面失败",e.errMsg,"jsError","error")}}):i.errorCallback(s,o,this.errorExit,this)},errorExit:function(){var e=this.data.smsInfo;e.smscode="",e.opacity=.5,e.verifyDisa=!0,this.setData({smsInfo:e})},showWaitModal:function(){var e=this,s=0,t=e.data.smsInfo,a=t.codeButText,i=t.sendSmsDisa,o=setInterval((function(){var t=e.data.smsInfo;a=60-(s+=1)+"s后请重试",i=!0,t.sendSmsDisa=i,t.codeButText=a,e.setData({smsInfo:t}),60===s&&(t.sendSmsDisa=!1,t.codeButText="发送验证码",e.setData({smsInfo:t}),clearInterval(o))}),1e3)},yodaEvent:function(e){var s=e.detail,t=s.status,a=s.code,o=s.msg;if(1===t)this.tapSeedSmS();else{var n=this.data.smsInfo.data.options;i.errorCallback({code:a,message:o},n,this.errorExit,this)}},bindMobileInput:function(e){var s=e.detail.value.trim(),t=this.data.smsInfo;t.mobile=s,t.sendSmsDisa=11!==s.length,this.setData({smsInfo:t})},bindSmsCodeInput:function(e){var s=e.detail.value,t=this.data.smsInfo;t.smscode=s,t.opacity=s.length>1&&t.isSend?1:.5,this.setData({smsInfo:t})},changeVerify:function(){var e=this.data.smsInfo.data;i.changeVerify(e)}};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'npm/@mtfe/yoda-static-weapp/yoda_modules/modules/sms/sms.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/voice/voice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-weapp-api/dist/index.js").wx;Object.defineProperty(exports,"__esModule",{value:!0});var t,i=require("../../utils/api.js"),o=new((t=i)&&t.__esModule?t:{default:t}).default,a={data:{voiceInfo:{}},initVoiceSDK:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.data,i=e.success,o=e.fail;this.callBackSuccess=i,this.callBackFail=o;var a=t.riskLevel.split("|"),s=t.mobile,n="";s&&(n=s.substring(0,3).split("").join(",")+",五个星,"+s.substring(8,11).split("").join(",")),this.setData({voiceInfo:{data:t,isMobile:s,isSend:!1,show:!0,voicecode:"",opacity:.5,mobileAria:n,sendVoiceDisa:!s,verifyDisa:!0,switchText:a.length>1,mobileLable:t.mobileLable||"手机号",verifyCodeLable:t.verifyCodeLable||"验证码",smscode:"",sendSmsDisa:!s,buttonValue:t.buttonValue||"验证"}})},tapSeedVoice:function(){var t=this,i=this,a=this.data,s=a.voiceInfo,n=a.voiceInfo,c=n.isMobile,r=n.data,d=r.action,l=r.request_code,f=r.type,v=s.mobile;c&&(v="");var u={title:"提示",content:"您现在方便接电话么",cancelText:"不方便",cancelButtonText:"不方便",cancelColor:"#333",confirmText:"方便",confirmButtonText:"方便",confirmColor:"#000",success:function(e){e.confirm&&o.sendInfo({request_code:l,type:f,action:d,options:{mobile:v,moduleEnable:!0}}).then((function(e){var o=e.status,a=e.error;1===o?(i.showWaitModal(),s.isSend=!0):(t.showAlert(a.message),i.handleError(a)),i.setData({voiceInfo:s})}))}};this.showAlert("您现在方便接电话么"),e.showModal?e.showModal(u):e.confirm&&e.confirm(u)},bindVerify:function(){var t=this,i=this,a=this.data,s=a.voiceInfo,n=a.voiceInfo,c=n.isMobile,r=n.voicecode,d=n.data,l=d.action,f=d.request_code,v=d.type,u=d.options,h=d.listIndex,b=s.mobile;c&&(b=""),e.showLoading({title:"验证中...",content:"验证中...",mask:!0}),o.verify({request_code:f,type:v,action:l,options:{voicecode:r,mobile:b,listIndex:h}}).then((function(a){e.hideLoading();var s=a.status,n=a.data,c=a.error;if(1===s){if(o.nextVerify(h,n.nextVerifyMethodId))return;o.successCallback(n.request_code,n.response_code,u,t)}else i.handleError(c),t.showAlert(c.message)}))},handleError:function(e){var t=this.data.voiceInfo.data.options;o.errorCallback(e,t,121153===e.code?this.tapSeedVoice:this.errorExit,this)},errorExit:function(){var e=this.data.voiceInfo;e.voicecode="",e.opacity=.5,e.verifyDisa=!0,this.setData({voiceInfo:e})},showWaitModal:function(){var e=this,t=0,i=e.data.voiceInfo,o=i.codeButText,a=i.sendVoiceDisa,s=setInterval((function(){var i=e.data.voiceInfo;o=60-(t+=1)+"s后请重试",a=!0,i.sendVoiceDisa=a,i.codeButText=o,e.setData({voiceInfo:i}),60===t&&(i.codeButText="发送验证码",i.sendVoiceDisa=!1,e.setData({voiceInfo:i}),clearInterval(s))}),1e3)},bindMobileInput:function(e){var t=e.detail.value,i=this.data.voiceInfo;i.mobile=t,i.sendVoiceDisa=11!==t.length,this.setData({voiceInfo:i})},bindVoiceCodeInput:function(e){var t=e.detail.value,i=this.data.voiceInfo;i.voicecode=t,i.opacity=t.length>1&&i.isSend?1:.5,this.setData({voiceInfo:i})},yodaEvent:function(e){var t=e.detail,i=t.status,a=t.code,s=t.msg;if(1===i)this.tapSeedVoice();else{var n=this.data.voiceInfo.data.options;o.errorCallback({code:a,message:s},n,this.errorExit,this)}},changeVerify:function(){var e=this.data.voiceInfo.data;o.changeVerify(e)}};exports.default=a;
},{isPage:false,isComponent:false,currentFile:'npm/@mtfe/yoda-static-weapp/yoda_modules/modules/voice/voice.js'});$gwx19_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_0 || [];
function gz$gwx19_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([a,[3,'background-color: '],[[7],[3,'bgcolor']]])
Z([3,'yodaEvent'])
Z([3,'yoda'])
Z([3,'yodaRef'])
Z([[2,'==='],[[7],[3,'show']],[[2,'-'],[1,1]]])
Z([[10],[[7],[3,'groupInfo']]])
Z([3,'popsgroup'])
Z([[2,'==='],[[7],[3,'show']],[1,4]])
Z([[10],[[7],[3,'smsInfo']]])
Z([3,'popssms'])
Z([[2,'==='],[[7],[3,'show']],[1,18]])
Z([[10],[[7],[3,'passwordInfo']]])
Z([3,'popspassword'])
Z([[2,'==='],[[7],[3,'show']],[1,40]])
Z([[10],[[7],[3,'voiceInfo']]])
Z([3,'popsvoice'])
Z([[2,'==='],[[7],[3,'show']],[1,69]])
Z([[10],[[7],[3,'buyingInfo']]])
Z([3,'popsbuy'])
Z([[2,'==='],[[7],[3,'show']],[1,79]])
Z([[10],[[7],[3,'lbsInfo']]])
Z([3,'popslbs'])
Z([[2,'==='],[[7],[3,'show']],[1,89]])
Z([[10],[[7],[3,'birthdayInfo']]])
Z([3,'popsbirthday'])
Z([[2,'==='],[[7],[3,'show']],[1,100]])
Z([[10],[[7],[3,'namesInfo']]])
Z([3,'popsnames'])
Z([[2,'==='],[[7],[3,'show']],[1,110]])
Z([[10],[[7],[3,'idcardInfo']]])
Z([3,'popsidcard'])
Z([[2,'==='],[[7],[3,'show']],[1,117]])
Z([[10],[[7],[3,'faceInfo']]])
Z([3,'popsface'])
Z([[2,'&&'],[[7],[3,'isOpenAccessibility']],[[7],[3,'isAlert']]])
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_0=true;
var x=['./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index.wxml','./../group/group.wxml','./../sms/sms.wxml','./../password/password.wxml','./../voice/voice.wxml','./../buying/buying.wxml','./../lbs/lbs.wxml','./../birthday/birthday.wxml','./../names/names.wxml','./../idcard/idcard.wxml','./../face/face.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_0_1()
var aL=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oX=_mz(z,'yoda-component',['bind:yodaevent',2,'id',1,'ref',2],[],e,s,gg)
_(aL,oX)
var tM=_v()
_(aL,tM)
if(_oz(z,5,e,s,gg)){tM.wxVkey=1
var lY=e_[x[0]].i
_ai(lY,x[1],e_,x[0],1,175)
var aZ=_v()
_(tM,aZ)
var t1=_oz(z,7,e,s,gg)
var e2=_gd(x[0],t1,e_,d_)
if(e2){
var b3=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[0],1,224)
lY.pop()
}
var eN=_v()
_(aL,eN)
if(_oz(z,8,e,s,gg)){eN.wxVkey=1
var o4=e_[x[0]].i
_ai(o4,x[2],e_,x[0],1,302)
var x5=_v()
_(eN,x5)
var o6=_oz(z,10,e,s,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],1,347)
o4.pop()
}
var bO=_v()
_(aL,bO)
if(_oz(z,11,e,s,gg)){bO.wxVkey=1
var h9=e_[x[0]].i
_ai(h9,x[3],e_,x[0],1,422)
var o0=_v()
_(bO,o0)
var cAB=_oz(z,13,e,s,gg)
var oBB=_gd(x[0],cAB,e_,d_)
if(oBB){
var lCB=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
o0.wxXCkey=3
oBB(lCB,lCB,o0,gg)
gg.f=cur_globalf
}
else _w(cAB,x[0],1,477)
h9.pop()
}
var oP=_v()
_(aL,oP)
if(_oz(z,14,e,s,gg)){oP.wxVkey=1
var aDB=e_[x[0]].i
_ai(aDB,x[4],e_,x[0],1,572)
var tEB=_v()
_(oP,tEB)
var eFB=_oz(z,16,e,s,gg)
var bGB=_gd(x[0],eFB,e_,d_)
if(bGB){
var oHB=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
tEB.wxXCkey=3
bGB(oHB,oHB,tEB,gg)
gg.f=cur_globalf
}
else _w(eFB,x[0],1,621)
aDB.pop()
}
var xQ=_v()
_(aL,xQ)
if(_oz(z,17,e,s,gg)){xQ.wxVkey=1
var xIB=e_[x[0]].i
_ai(xIB,x[5],e_,x[0],1,700)
var oJB=_v()
_(xQ,oJB)
var fKB=_oz(z,19,e,s,gg)
var cLB=_gd(x[0],fKB,e_,d_)
if(cLB){
var hMB=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
oJB.wxXCkey=3
cLB(hMB,hMB,oJB,gg)
gg.f=cur_globalf
}
else _w(fKB,x[0],1,751)
xIB.pop()
}
var oR=_v()
_(aL,oR)
if(_oz(z,20,e,s,gg)){oR.wxVkey=1
var oNB=e_[x[0]].i
_ai(oNB,x[6],e_,x[0],1,839)
var cOB=_v()
_(oR,cOB)
var oPB=_oz(z,22,e,s,gg)
var lQB=_gd(x[0],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[0],1,884)
oNB.pop()
}
var fS=_v()
_(aL,fS)
if(_oz(z,23,e,s,gg)){fS.wxVkey=1
var tSB=e_[x[0]].i
_ai(tSB,x[7],e_,x[0],1,969)
var eTB=_v()
_(fS,eTB)
var bUB=_oz(z,25,e,s,gg)
var oVB=_gd(x[0],bUB,e_,d_)
if(oVB){
var xWB=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
eTB.wxXCkey=3
oVB(xWB,xWB,eTB,gg)
gg.f=cur_globalf
}
else _w(bUB,x[0],1,1024)
tSB.pop()
}
var cT=_v()
_(aL,cT)
if(_oz(z,26,e,s,gg)){cT.wxVkey=1
var oXB=e_[x[0]].i
_ai(oXB,x[8],e_,x[0],1,1120)
var fYB=_v()
_(cT,fYB)
var cZB=_oz(z,28,e,s,gg)
var h1B=_gd(x[0],cZB,e_,d_)
if(h1B){
var o2B=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
fYB.wxXCkey=3
h1B(o2B,o2B,fYB,gg)
gg.f=cur_globalf
}
else _w(cZB,x[0],1,1169)
oXB.pop()
}
var hU=_v()
_(aL,hU)
if(_oz(z,29,e,s,gg)){hU.wxVkey=1
var c3B=e_[x[0]].i
_ai(c3B,x[9],e_,x[0],1,1259)
var o4B=_v()
_(hU,o4B)
var l5B=_oz(z,31,e,s,gg)
var a6B=_gd(x[0],l5B,e_,d_)
if(a6B){
var t7B=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
o4B.wxXCkey=3
a6B(t7B,t7B,o4B,gg)
gg.f=cur_globalf
}
else _w(l5B,x[0],1,1310)
c3B.pop()
}
var oV=_v()
_(aL,oV)
if(_oz(z,32,e,s,gg)){oV.wxVkey=1
var e8B=e_[x[0]].i
_ai(e8B,x[10],e_,x[0],1,1402)
var b9B=_v()
_(oV,b9B)
var o0B=_oz(z,34,e,s,gg)
var xAC=_gd(x[0],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[0],1,1449)
e8B.pop()
}
var cW=_v()
_(aL,cW)
if(_oz(z,35,e,s,gg)){cW.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
_(r,aL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index.wxml'] = [$gwx19_XC_0, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index.wxml'] = $gwx19_XC_0( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index.wxml' );
	;__wxRoute = "npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index.js";define("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../archer/dist/es6/index.js").page,a=require("../../../../mt-weapp-api/dist/index.js").wx;function t(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.yodaUrl=void 0;var s=t(require("../sms/sms.js")),i=t(require("../voice/voice.js")),o=t(require("../lbs/lbs.js")),n=t(require("../buying/buying.js")),c=t(require("../group/group.js")),r=t(require("../names/names.js")),d=t(require("../birthday/birthday.js")),l=t(require("../password/password.js")),u=t(require("../face/face.js")),f=t(require("../../utils/api.js")),p=require("../../utils/config.js"),g=t(require("../../utils/yodaOwl.js")),b=new f.default,y=g.default.getInstance(),h=exports.yodaUrl=function(e){var a="https://verify.meituan.com";switch(e){case"staging":a="https://verify.inf.st.meituan.com";break;case"test":a="https://verify.inf.test.meituan.com"}return getApp().globalData||(getApp().globalData={}),getApp().globalData.yodaUrl=a,a};e({data:{show:0,bgcolor:"#FFFFFF",isOpenAccessibility:!1,isAlert:!1,alertText:""},onReady:function(){var e=this;console.log("modules/index/index onReady"),"function"==typeof a.checkIsOpenAccessibility&&a.canIUse("checkIsOpenAccessibility.success.open")&&"function"==typeof a.getDeviceInfo&&a.canIUse("getDeviceInfo.return.brand")&&a.checkIsOpenAccessibility({success:function(t){var s=a.getDeviceInfo();e.setData({isOpenAccessibility:t.open&&"iPhone"===s.brand})},fail:function(){}})},yodaRef:function(e){this.Yoda=e},onLoad:function(e){var t=this,s=e.requestCode,i=e.navigate,o=e.delta,n=e.env,c=e.appletsfp,r=e.callbackName;n&&h(n),y.init(s,n);var d=!!a.mtShare;if(this.setData({isMMP:d}),s)b.getPageData(s,1).then((function(e){var s=e.status,d=e.data;if(0===s){var l=e.error;a.showToast({icon:"none",title:"系统状态异常",content:"系统状态异常",complete:function(){b.failCallback(l.code,l.message,{navigate:i,delta:o,callbackName:r})}})}else{var u=d.riskLevel.split("|"),f=[];u.forEach((function(e){f.push(e.split(","))})),1===f.length?d.type=f[0][0]:f.length>1&&(d.type=-1),d.listIndex=d.listIndex||0,"GROUP"!==d.category&&"MULTIPLE"!==d.category||(d.riskNameGroup=JSON.parse(d.riskLevelInfo),f[0].forEach((function(e){p.modules[e]||(d.type=-2)}))),d.riskGroup=f,t.setData({show:Number(d.type)}),d.env=n,d.appletsfp=c,d.options={navigate:i,delta:o,callbackName:r},t.setPageStore(d)}})).catch((function(){a.showToast({title:"pageData请求异常",content:"pageData请求异常",icon:"none",duration:3e3})}));else{var l=getApp().globalData.yodaPageData;l&&(l.listIndex=l.listIndex||0,"GROUP"!==l.category&&"MULTIPLE"!==l.category||l.riskGroup[0].forEach((function(e){p.modules[e]||(l.type=-2)})),t.setData({show:Number(l.type)}),t.setPageStore(l))}},onUnload:function(e){var a=getApp().globalData.yodaPageData||{};console.log("modules/index/index onUnload",a.isNextVerify),"function"!=typeof getApp().globalData.YodaUnload||a.isNextVerify||getApp().globalData.YodaUnload(e),f.default.setNextVerify(!1)},showAlert:function(e){var a=this;setTimeout((function(){a.setData({isAlert:!0,alertText:e})}),500),setTimeout((function(){a.setData({isAlert:!1,alertText:""})}),3e3)},setPageStore:function(e){getApp().globalData.yodaPageData=e,this.gotoYodaPage(Number(e.type),{data:e})},gotoYodaPage:function(e,a){var t=this,f=a.data.request_code,p=a.data.env,g=a.data.appletsfp||"";switch(!this.Yoda&&this.selectComponent&&(t.Yoda=this.selectComponent("#yoda")),y.pv(e),e){case-1:Object.keys(c.default).forEach((function(e){"data"===e?Object.assign(t.data,c.default.data):t[e]=c.default[e]})),t.initGroupSDK(a);break;case 4:Object.keys(s.default).forEach((function(e){"data"===e?Object.assign(t.data,s.default.data):t[e]=s.default[e]})),t.initSmsSDK(a);break;case 18:Object.keys(l.default).forEach((function(e){"data"===e?Object.assign(t.data,l.default.data):t[e]=l.default[e]})),t.initPasswordSDK(a);break;case 40:Object.keys(i.default).forEach((function(e){"data"===e?Object.assign(t.data,i.default.data):t[e]=i.default[e]})),t.initVoiceSDK(a);break;case 69:Object.keys(n.default).forEach((function(e){"data"===e?Object.assign(t.data,n.default.data):t[e]=n.default[e]})),t.initBuyingSDK(a);break;case 79:Object.keys(o.default).forEach((function(e){"data"===e?Object.assign(t.data,o.default.data):t[e]=o.default[e]})),t.initLbsSDK(a);break;case 89:Object.keys(d.default).forEach((function(e){"data"===e?Object.assign(t.data,d.default.data):t[e]=d.default[e]})),t.initBirthdaySDK(a);break;case 100:Object.keys(r.default).forEach((function(e){"data"===e?Object.assign(t.data,r.default.data):t[e]=r.default[e]})),t.initNamesSDK(a);break;case 117:Object.keys(u.default).forEach((function(e){"data"===e?Object.assign(t.data,u.default.data):t[e]=u.default[e]})),t.initFaceSDK(a);break;case 1:case 71:t.Yoda.init({requestCode:f,env:p,appletsfp:g,isPage:!0});break;default:b.toWebView({requestCode:f,env:p,listIndex:a.data.listIndex})}},yodaEvent:function(e){var a=e;e.detail&&(a=e.detail);var t=a,s=t.status,i=t.responseCode,o=t.requestCode,n=t.code,c=t.msg;b.callWebViewAndComponent({status:s,requestCode:o,responseCode:i,code:n,msg:c}),this.setData({bgcolor:"#FFFFFF"})}});
},{isPage:true,isComponent:true,currentFile:'npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index.js'});require("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/index.js");$gwx19_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_1 || [];
function gz$gwx19_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_1=true;
var x=['./npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/public.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/public.wxml'] = [$gwx19_XC_1, './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/public.wxml'];else __wxAppCode__['npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/public.wxml'] = $gwx19_XC_1( './npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/public.wxml' );
	;__wxRoute = "npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/public";__wxRouteBegin = true;__wxAppCurrentFile__="npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/public.js";define("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/public.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../archer/dist/es6/index.js").page;var t,s=require("../../utils/yodaOwl.js"),n=((t=s)&&t.__esModule?t:{default:t}).default.getInstance();e({data:{url:""},onUnload:function(){this.getOpenerEventChannel().emit("backEvent",{})},onLoad:function(e){if(e.responseCode&&console.log("这是验证成功回调了",e),n.init(e.requestCode,e.env),n.pv(""),"help"===e.type)console.log("publish query ===>",e),this.setData({url:"https://verify.meituan.com/feedback/manmachine/#/?requestCode="+e.requestCode});else if("face"===e.type)this.setData({url:"https://rules-center.meituan.com/m/detail/guize/2"});else if(e.requestCode){var t=e.env||"",s=["requestCode="+e.requestCode,"succCallbackKNBFun=mp_call","env="+t,"listIndex="+(e.listIndex||0)];s=s.join("&");var a=({staging:"https://verify.inf.st.meituan.com",dev:"https://verify.inf.dev.meituan.com",test:"https://verify.inf.test.meituan.com"}[t]||"https://verify.meituan.com")+"/v2/app/general_page?"+s;this.setData({url:a})}},onmessage:function(e){var t=e.detail.data,s=t[t.length-1];console.log("postamessage",s),this.getOpenerEventChannel().emit("someEvent",s)}});
},{isPage:true,isComponent:true,currentFile:'npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/public.js'});require("npm/@mtfe/yoda-static-weapp/yoda_modules/modules/index/public.js");